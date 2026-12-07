(function () {
  "use strict";

  window.PORTFOLIO_ASSISTANT_RAG_CONFIG = {
    endpoint: "/api/tyla",
    method: "POST",
    headers: {},
    timeoutMs: 18000,
    fallbackToLocal: true,
    autoNavigateOnExplicitLinkIntent: false,
    buildBody: function (question, history) {
      var portfolio = window.PORTFOLIO || {};
      var safeHistory = Array.isArray(history) ? history.slice(-6).map(function (item) {
        return {
          role: item && item.role === "assistant" ? "assistant" : "user",
          content: String(item && item.content || "").slice(0, 900)
        };
      }) : [];
      return {
        question: String(question || "").slice(0, 500),
        page: window.location.pathname,
        title: document.title,
        contentVersion: portfolio.config && portfolio.config.contentVersion,
        history: safeHistory
      };
    },
    parseResponse: function (data) {
      if (typeof data === "string") return { answer: data };
      return {
        answer: data && (data.answer || data.response || data.message || data.output || data.result),
        links: data && (data.links || data.sources),
        action: data && data.action
      };
    }
  };
})();
