/**
 * Browser shims for Cordova-specific APIs so the web build doesn't error.
 */
window.cordova = window.cordova || {};
navigator.splashscreen = navigator.splashscreen || { hide: function(){} };
navigator.app = navigator.app || { exitApp: function(){} };
if (!window.plugins) { window.plugins = {}; }
