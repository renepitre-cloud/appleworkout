import UIKit
import WebKit

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    var window: UIWindow?
    func application(_ app: UIApplication, didFinishLaunchingWithOptions o: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        app.isIdleTimerDisabled = true
        let w = UIWindow(frame: UIScreen.main.bounds)
        w.overrideUserInterfaceStyle = .light
        w.rootViewController = WebController()
        w.makeKeyAndVisible()
        window = w
        return true
    }
}

final class WebController: UIViewController, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
    private var web: WKWebView!

    override func loadView() {
        let c = WKWebViewConfiguration()
        c.userContentController.add(self, name: "app")
        web = WKWebView(frame: .zero, configuration: c)
        web.navigationDelegate = self
        web.uiDelegate = self
        web.isOpaque = false
        web.backgroundColor = UIColor(red: 0.945, green: 0.961, blue: 0.953, alpha: 1)
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.bounces = false
        view = web
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        let dir = Bundle.main.bundleURL.appendingPathComponent("www")
        web.loadFileURL(dir.appendingPathComponent("index.html"), allowingReadAccessTo: dir)
    }

    // Only the app's own page loads here. Web links open in Safari or YouTube.
    func webView(_ v: WKWebView, decidePolicyFor a: WKNavigationAction, decisionHandler done: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let u = a.request.url else { done(.cancel); return }
        if u.isFileURL { done(.allow); return }
        if u.scheme == "https" { UIApplication.shared.open(u) }
        done(.cancel)
    }

    // Save a backup through the share sheet.
    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
        guard let d = m.body as? [String: String], let name = d["name"], let text = d["text"] else { return }
        let f = FileManager.default.temporaryDirectory.appendingPathComponent((name as NSString).lastPathComponent)
        do { try text.write(to: f, atomically: true, encoding: .utf8) } catch { return }
        let s = UIActivityViewController(activityItems: [f], applicationActivities: nil)
        s.popoverPresentationController?.sourceView = view
        s.popoverPresentationController?.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.midY, width: 1, height: 1)
        present(s, animated: true)
    }

    func webView(_ v: WKWebView, runJavaScriptAlertPanelWithMessage m: String, initiatedByFrame f: WKFrameInfo, completionHandler done: @escaping () -> Void) {
        let a = UIAlertController(title: nil, message: m, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "OK", style: .default) { _ in done() })
        present(a, animated: true)
    }

    func webView(_ v: WKWebView, runJavaScriptConfirmPanelWithMessage m: String, initiatedByFrame f: WKFrameInfo, completionHandler done: @escaping (Bool) -> Void) {
        let a = UIAlertController(title: nil, message: m, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "Cancel", style: .cancel) { _ in done(false) })
        a.addAction(UIAlertAction(title: "OK", style: .default) { _ in done(true) })
        present(a, animated: true)
    }
}
