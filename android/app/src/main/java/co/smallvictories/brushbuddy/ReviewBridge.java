package co.smallvictories.brushbuddy;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.webkit.JavascriptInterface;

/**
 * Exposed to the page as {@code window.BrushBuddyReview}. app.js only calls
 * {@link #requestReview()} after a grown-up has passed its parental gate, and
 * applies its own frequency limits first.
 *
 * It opens the app's Play Store page rather than the In-App Review API: that
 * API has a hidden quota and shows nothing when it is used up, so a grown-up
 * who just solved the gate would see nothing happen.
 */
final class ReviewBridge {

    static final String NAME = "BrushBuddyReview";
    // The released app's id, also from debug builds (which add a .debug suffix).
    private static final String PACKAGE = "co.smallvictories.brushbuddy";

    private final Activity activity;

    ReviewBridge(Activity activity) {
        this.activity = activity;
    }

    /** Called on a WebView background thread; the store is opened on the UI thread. */
    @JavascriptInterface
    public void requestReview() {
        activity.runOnUiThread(() -> {
            if (activity.isFinishing() || activity.isDestroyed()) return;
            try {
                open("market://details?id=" + PACKAGE);
            } catch (ActivityNotFoundException noPlayStore) {
                try {
                    open("https://play.google.com/store/apps/details?id=" + PACKAGE);
                } catch (ActivityNotFoundException noBrowser) {
                    // Nothing on the device can show the listing; nothing to do.
                }
            }
        });
    }

    private void open(String url) {
        activity.startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
    }
}
