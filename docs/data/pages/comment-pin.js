/* CommentPin page spec (Dec 11): where a thread is anchored on the canvas; hover shows a preview. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const AR = { initials: 'AR', type: 'dark-pink' }, SP = { initials: 'SP', type: 'green' }, LF = { initials: 'LF', type: 'yellow' };
  const preview = { name: 'Ana Ruiz', time: '2 days ago', text: 'Should the outage risk model use the 2026 failure data?', replies: '2 replies' };
  return {
    name: 'CommentPin',
    rowsWide: true, // drawn at real size, full-width rows
    try: {
      render: () => h(I.CommentPin, { avatars: [AR], preview, onClick: () => {} }),
      code: '<IFS.CommentPin avatars={[{ initials: \'AR\', type: \'dark-pink\' }]} preview={{ name: \'Ana Ruiz\', time: \'2 days ago\', text: \'…\', replies: \'2 replies\' }} onClick={…} />',
    },
    rows: {
      variants: [
        { name: 'Unread', code: 'type="unread"', text: 'A thread with news for you, in blue. The default.', render: () => h(I.CommentPin, { avatars: [AR] }) },
        { name: 'Read', code: 'type="read"', text: 'A thread you have seen.', render: () => h(I.CommentPin, { type: 'read', avatars: [AR] }) },
        { name: 'Cooper', code: 'type="cooper"', text: 'A thread Cooper started or joined.', render: () => h(I.CommentPin, { type: 'cooper', avatars: [{ type: 'cooper' }, AR] }) },
        { name: 'Several authors', code: 'avatars={[…]}', text: 'Up to three people in the thread.', render: () => h(I.CommentPin, { avatars: [AR, SP, LF] }) },
        { name: 'Count', code: 'count={5}', text: 'Several threads rolled up on a collapsed node.', render: () => h(I.CommentPin, { count: 5 }) },
      ],
      states: [
        { name: 'Rest', text: 'The pin alone, on its anchor.', render: () => h(I.CommentPin, { avatars: [AR], preview }) },
        { name: 'Hover', code: 'state="hover"', text: 'Hover or focus opens a preview of the first comment.', render: () => h(I.CommentPin, { avatars: [AR], preview, state: 'hover' }) },
      ],
    },
  };
})();
