document.addEventListener(
  "DOMContentLoaded",
  function () {
    // leave the browser time to paint the loader before navigating away
    setTimeout(() => {
      document.forms[0].submit();
    }, 100);
  },
  false,
);
