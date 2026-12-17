(function () {
        // Case filter
        var buttons = Array.prototype.slice.call(document.querySelectorAll('.fbtn'));
        var cards = Array.prototype.slice.call(document.querySelectorAll('#caseGrid .case-card'));
        var details = Array.prototype.slice.call(document.querySelectorAll('#caseDetails .case-detail[data-patterns]'));
        var countEl = document.getElementById('filterCount');
        var labels = {
          all: 'all ' + cards.length + ' cases',
          social: 'social engineering cases',
          credential: 'credential cases',
          thirdparty: 'third-party / SaaS cases',
          ransomware: 'ransomware / exfiltration cases',
          misplaced: 'data-in-the-wrong-place cases',
          webapp: 'web / system flaw cases',
          availability: 'availability / DDoS cases'
        };
        function applyFilter(key) {
          buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-filter') === key ? 'true' : 'false'); });
          var n = 0;
          function match(el) {
            if (key === 'all') return true;
            var p = (el.getAttribute('data-patterns') || '').split(' ');
            return p.indexOf(key) !== -1;
          }
          cards.forEach(function (c) { var m = match(c); c.classList.toggle('hidden-case', !m); if (m) n++; });
          details.forEach(function (d) { d.classList.toggle('hidden-case', !match(d)); });
          if (countEl) countEl.textContent = key === 'all' ? 'Showing all ' + cards.length + ' cases' : 'Showing ' + n + ' of ' + cards.length + ' — ' + labels[key];
        }
        // Button counts derived from data-patterns, never hard-coded in labels
        buttons.forEach(function (b) {
          var key = b.getAttribute('data-filter');
          var n = cards.filter(function (c) {
            return key === 'all' || (c.getAttribute('data-patterns') || '').split(' ').indexOf(key) !== -1;
          }).length;
          b.textContent = b.textContent.trim() + ' · ' + n;
          b.addEventListener('click', function () { applyFilter(key); });
        });
        if (buttons.length) applyFilter('all');

        // Expand / collapse all case files
        var allDetails = Array.prototype.slice.call(document.querySelectorAll('#caseDetails .case-detail'));
        var expandAll = document.getElementById('expandAll');
        if (expandAll) expandAll.addEventListener('click', function () {
          allDetails.forEach(function (d) { d.open = true; });
        });
        var collapseAll = document.getElementById('collapseAll');
        if (collapseAll) collapseAll.addEventListener('click', function () {
          allDetails.forEach(function (d) { d.open = false; });
        });

        // Open a case file when arriving via a card link (hash navigation)
        function openFromHash() {
          var id = window.location.hash.replace('#', '');
          if (!id) return;
          var el = document.getElementById(id);
          if (!el) return;
          var box = el.tagName === 'DETAILS' ? el : el.closest('details');
          if (box && box.classList.contains('hidden-case')) applyFilter('all');
          if (box) { box.open = true; el.scrollIntoView(); }
        }
        window.addEventListener('hashchange', openFromHash);
        openFromHash();

        // Organisation index filter (optional: the full A-Z list works without JS)
        var orgInput = document.getElementById('orgFilter');
        if (orgInput) {
          var orgCount = document.getElementById('orgCount');
          var sections = Array.prototype.slice.call(document.querySelectorAll('.org-section'));
          orgInput.addEventListener('input', function () {
            var q = orgInput.value.trim().toLowerCase(), shown = 0;
            sections.forEach(function (sec) {
              var any = false;
              Array.prototype.forEach.call(sec.querySelectorAll('li'), function (li) {
                var m = !q || li.textContent.toLowerCase().indexOf(q) !== -1;
                li.hidden = !m; if (m) { any = true; shown++; }
              });
              sec.hidden = !any;
            });
            if (orgCount) orgCount.textContent = q ? shown + ' matching organisation' + (shown === 1 ? '' : 's') : '';
          });
        }
      })();
