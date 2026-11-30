const badgeSelectors = [
  'a[href*="lovable.dev"]',
  'a[href*="lovable.app"]',
  '#lovable-badge',
  '[id*="lovable" i]',
  '[class*="lovable" i]',
  'iframe[src*="lovable"]',
].join(',')

function removeLovableBadges(node: Node) {
  if (!(node instanceof Element)) return

  if (node.matches(badgeSelectors)) node.remove()
  node.querySelectorAll(badgeSelectors).forEach((badge) => badge.remove())
}

export function hideLovableBadge() {
  if (!document.body) return

  document.body.querySelectorAll(badgeSelectors).forEach((badge) => badge.remove())

  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach(removeLovableBadges)
    })
  })

  observer.observe(document.body, { childList: true, subtree: true })
}
