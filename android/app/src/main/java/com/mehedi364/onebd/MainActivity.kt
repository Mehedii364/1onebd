package com.mehedi364.onebd

import android.annotation.SuppressLint
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.net.Uri
import android.os.Bundle
import android.view.View
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Button
import android.widget.LinearLayout
import android.widget.ProgressBar
import androidx.activity.OnBackPressedCallback
import androidx.appcompat.app.AppCompatActivity
import androidx.swiperefreshlayout.widget.SwipeRefreshLayout

/**
 * ONEBD - Bangladesh Government Information & Citizen Services Platform
 * Secure Android WebView Shell Implementation
 * Developer: Mehedi364 (Md. Mehedi Hasan)
 */
class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView
    private lateinit var progressBar: ProgressBar
    private lateinit var swipeRefresh: SwipeRefreshLayout
    private lateinit var errorLayout: LinearLayout
    private lateinit var retryButton: Button

    // Base production URL where ONEBD is deployed
    private val productionHost = "onebd.epizy.com"
    private val defaultUrl = "https://onebd.epizy.com"

    // Whitelist of trusted Bangladeshi government & mapping hosts allowed within WebView
    private val trustedHostSuffixes = listOf(
        "gov.bd",
        "bangladesh.gov.bd",
        "openstreetmap.org",
        "open-meteo.com"
    )

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        webView = findViewById(R.id.webView)
        progressBar = findViewById(R.id.progressBar)
        swipeRefresh = findViewById(R.id.swipeRefresh)
        errorLayout = findViewById(R.id.errorLayout)
        retryButton = findViewById(R.id.retryButton)

        setupSecurityAndSettings()
        setupClients()
        setupBackNavigation()

        retryButton.setOnClickListener {
            if (isNetworkAvailable()) {
                errorLayout.visibility = View.GONE
                webView.visibility = View.VISIBLE
                webView.reload()
            }
        }

        swipeRefresh.setOnRefreshListener {
            if (isNetworkAvailable()) {
                webView.reload()
            } else {
                swipeRefresh.isRefreshing = false
                showOfflineError()
            }
        }

        if (isNetworkAvailable()) {
            webView.loadUrl(defaultUrl)
        } else {
            showOfflineError()
        }
    }

    private fun setupSecurityAndSettings() {
        val settings = webView.settings

        // Modern web compatibility
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.cacheMode = WebSettings.LOAD_DEFAULT

        // Hardened WebView Security Rules
        // Disallow arbitrary local file access from within web content
        settings.allowFileAccess = false
        settings.allowContentAccess = false
        settings.allowFileAccessFromFileURLs = false
        settings.allowUniversalAccessFromFileURLs = false

        // Geolocation: require explicit runtime authorization
        settings.setGeolocationEnabled(false)

        // Custom User Agent to identify native ONEBD Android shell
        val defaultUserAgent = settings.userAgentString
        settings.userAgentString = "$defaultUserAgent ONEBD-Android/1.0.0 (by Mehedi364)"
    }

    private fun setupClients() {
        webView.webViewClient = object : WebViewClient() {
            override fun onPageStarted(view: WebView?, url: String?, favicon: Bitmap?) {
                super.onPageStarted(view, url, favicon)
                progressBar.visibility = View.VISIBLE
            }

            override fun onPageFinished(view: WebView?, url: String?) {
                super.onPageFinished(view, url)
                progressBar.visibility = View.GONE
                swipeRefresh.isRefreshing = false
            }

            override fun onReceivedError(
                view: WebView?,
                request: WebResourceRequest?,
                error: WebResourceError?
            ) {
                super.onReceivedError(view, request, error)
                if (request?.isForMainFrame == true) {
                    showOfflineError()
                }
            }

            override fun shouldOverrideUrlLoading(
                view: WebView?,
                request: WebResourceRequest?
            ): Boolean {
                val uri = request?.url ?: return false
                val host = uri.host?.lowercase() ?: ""

                // 1. Handle tel:, mailto:, and sms: scheme intents
                if (uri.scheme == "tel" || uri.scheme == "mailto" || uri.scheme == "sms") {
                    val intent = Intent(Intent.ACTION_VIEW, uri)
                    startActivity(intent)
                    return true
                }

                // 2. Internal or Whitelisted Host: load within secure WebView
                val isTrusted = host == productionHost || trustedHostSuffixes.any { host.endsWith(it) }
                if (isTrusted) {
                    return false
                }

                // 3. Untrusted / External third-party site: launch in device default browser
                val browserIntent = Intent(Intent.ACTION_VIEW, uri)
                startActivity(browserIntent)
                return true
            }
        }
    }

    private fun setupBackNavigation() {
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (webView.canGoBack()) {
                    webView.goBack()
                } else {
                    isEnabled = false
                    onBackPressedDispatcher.onBackPressed()
                }
            }
        })
    }

    private fun isNetworkAvailable(): Boolean {
        val connectivityManager =
            getSystemService(Context.CONNECTIVITY_SERVICE) as ConnectivityManager
        val network = connectivityManager.activeNetwork ?: return false
        val capabilities = connectivityManager.getNetworkCapabilities(network) ?: return false
        return capabilities.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
    }

    private fun showOfflineError() {
        webView.visibility = View.GONE
        errorLayout.visibility = View.VISIBLE
        progressBar.visibility = View.GONE
    }
}
