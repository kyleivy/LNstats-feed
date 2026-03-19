<div id="rss-feed"></div>

<script>
fetch("https://yourdomain.com/feed.xml")
  .then(res => res.text())
  .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
  .then(data => {
    const items = data.querySelectorAll("item");
    let html = "";

    items.forEach((el, i) => {
      if (i > 5) return;

      html += `
        <div>
          <h3><a href="${el.querySelector("link").textContent}">
            ${el.querySelector("title").textContent}
          </a></h3>
        </div>
      `;
    });

    document.getElementById("rss-feed").innerHTML = html;
  });
</script>