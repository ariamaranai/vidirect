onunhandledrejection = e => e.preventDefault();
{
  let $ = (a, b) =>
    scripting.executeScript({
      target: { tabId: (b ?? a).id, allFrames: !0 },
      world: "MAIN",
      files: ["video.js"]
    }, results =>
      $ = results[0].result
    );
  let { action, contextMenus, downloads, runtime, scripting, tabs } = chrome;
  action.onClicked.addListener($);
  contextMenus.onClicked.addListener($);
  downloads.onCreated.addListener(item =>
    (!item.byExtensionId && item.mime.startsWith("video") && (new URL(item.referrer).host) === $) && (
      downloads.cancel($ = item.id),
      downloads.erase({ id: $ }),      
      tabs.query({ active: !0, currentWindow: !0 }, tabs =>
        tabs.create({ url: "vidirect.mp4.htm?" + item.finalUrl, index: tabs[0].index + 1 })
      )
    )
  );
  runtime.onInstalled.addListener(() =>
    contextMenus.create({
      id: "",
      title: "Open video in new tab",
      contexts: ["page", "video"],
      documentUrlPatterns: ["https://*/*"]
    })
  );
}
