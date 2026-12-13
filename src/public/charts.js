for(const node of document.querySelectorAll('[data-progress]'))node.style.width=`${Math.max(0,Math.min(100,Number(node.dataset.progress)||0))}%`;
