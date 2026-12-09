// Every step runs even when one before it failed; the first failure is the one reported.
import { NativeHelperError } from "../device-capture/native-helper.js";
// `ready` hears the failure once the native side is done, before the listener closes: a close request's own
// connection holds it open.
export async function releaseSession(a, ready) {
  if (a.polling) clearTimeout(a.polling);
  await a.starting?.catch(() => {});
  let failure,
    failed = false;
  const remember = (error) => {
    if (!failed) {
      failed = true;
      failure = error;
    }
  };
  // Filesystem reads do not inherit the helper's timeout: the last read gets a bounded grace, and native Stop always runs.
  if (a.passive) {
    let timer;
    try {
      await Promise.race([
        a.passive,
        new Promise((_, reject) => {
          timer = setTimeout(
            () =>
              reject(
                new NativeHelperError(
                  "The native preview read did not settle within the shutdown grace period.",
                  true,
                  "PASSIVE_READ_UNSETTLED",
                ),
              ),
            2000,
          );
        }),
      ]);
    } catch (error) {
      remember(error);
    } finally {
      if (timer) clearTimeout(timer);
    }
  }
  try {
    await a.helper?.close();
  } catch (error) {
    remember(error);
  }
  try {
    await a.publishing;
  } catch (error) {
    remember(error);
  }
  a.revoked = true;
  a.enabled = false;
  a.latest = undefined;
  for (const r of a.recordings.values()) if (r.timer) clearTimeout(r.timer);
  try {
    await a.store.closeVideoUploads();
  } catch (error) {
    remember(error);
  }
  const listenerClosed = new Promise((resolve) => {
    const timer = setTimeout(() => a.server.closeAllConnections(), 5000);
    timer.unref?.();
    try {
      a.server.close((error) => {
        clearTimeout(timer);
        if (error) remember(error);
        resolve();
      });
    } catch (error) {
      clearTimeout(timer);
      remember(error);
      resolve();
    }
    try {
      a.server.closeIdleConnections();
    } catch (error) {
      remember(error);
    }
  });
  // An HTTP close request keeps this listener open: report native cleanup first, keeping ownership until it drains.
  if (failed)
    a.error = `Native shutdown is unconfirmed: ${failure instanceof Error ? failure.message : String(failure)} This session remains reserved; do not start a replacement capture.`;
  ready({ failed, ...(failed ? { error: a.error } : {}) });
  await listenerClosed;
  return { failed, failure };
}
