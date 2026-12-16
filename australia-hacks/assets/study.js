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
        buttons.forEach(function (b) {
          b.addEventListener('click', function () { applyFilter(b.getAttribute('data-filter')); });
        });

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
          if (el && el.classList.contains('hidden-case')) applyFilter('all');
          if (el && el.tagName === 'DETAILS') { el.open = true; el.scrollIntoView(); }
        }
        window.addEventListener('hashchange', openFromHash);
        openFromHash();

      })();
