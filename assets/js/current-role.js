// Shows the current role kept in EDIT_HERE/private/current-role.js, but only when
// privacy.hideCurrentRole is false in EDIT_HERE/portfolio-data.js. Must load right
// after portfolio-data.js and before render.js.
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
    return;
  }
  root.PortfolioCurrentRole = api;
  var portfolio = root.PORTFOLIO;
  if (!portfolio || !portfolio.privacy || portfolio.privacy.hideCurrentRole !== false) return;
  // Same folder depth as this script: "" on root pages, "../" on case studies.
  var self = root.document && root.document.currentScript;
  var base = self ? self.getAttribute("src").replace(/assets\/js\/current-role\.js.*$/, "") : "";
  root.document.write(
    '<script src="' + base + 'EDIT_HERE/private/current-role.js"><\/script>' +
    "<script>PortfolioCurrentRole.apply(window.PORTFOLIO, window.PORTFOLIO_CURRENT_ROLE, document);<\/script>"
  );
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function apply(portfolio, role, doc) {
    if (!portfolio || !role || portfolio.__currentRoleApplied) return portfolio;
    portfolio.__currentRoleApplied = true;
    var experience = portfolio.experience || (portfolio.experience = {});
    experience.fullTime = [role.experience].concat(experience.fullTime || []);
    if (portfolio.hero && role.heroNote) portfolio.hero.note = role.heroNote;
    var a = portfolio.assistant || (portfolio.assistant = {});
    if (role.recruiterSummary) a.recruiterSummary = role.recruiterSummary;
    if (role.recruiterAnswer) a.recruiterAnswer = role.recruiterAnswer;
    if (role.proofPoints && role.proofPoints.length) a.proofPoints = role.proofPoints.concat((a.proofPoints || []).slice(1));
    a.roleFit = Object.assign({}, a.roleFit, role.roleFit);
    a.skillContext = Object.assign({}, a.skillContext, role.skillContext);
    if (role.quickPrompts && role.quickPrompts.length) a.quickPrompts = role.quickPrompts.slice();
    if (doc && doc.head && role.experience && role.experience.logo) {
      var style = doc.createElement("style");
      style.textContent = '#experience .standout-card .logo-box img[src$="' + role.experience.logo.split("/").pop() + '"]{padding:5px}';
      doc.head.appendChild(style);
    }
    return portfolio;
  }
  return { apply: apply };
});
