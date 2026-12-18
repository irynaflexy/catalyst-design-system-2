/* CommentPin page spec (Dec 11): where a thread is anchored on the canvas; hover shows a preview. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const AK = { initials: 'AK', type: 'dark-pink' }, SL = { initials: 'SL', type: 'green' }, TB = { initials: 'TB', type: 'yellow' };
  const preview = { name: 'Alex Kim', time: '2 days ago', text: 'Can we move the start date to Q2?', replies: '2 replies' };
  return {
    name: 'CommentPin',
    rowsWide: true, // drawn at real size, full-width rows
    try: {
      render: () => h(I.CommentPin, { avatars: [AK], preview, onClick: () => {} }),
      code: '<IFS.CommentPin avatars={[{ initials: \'AK\', type: \'dark-pink\' }]} preview={{ name: \'Alex Kim\', time: \'2 days ago\', text: \'…\', replies: \'2 replies\' }} onClick={…} />',
    },
    rows: {
      variants: [
        { name: 'Unread', code: 'type="unread"', text: 'A thread with news for you, in blue. The default.', render: () => h(I.CommentPin, { avatars: [AK] }) },
        { name: 'Read', code: 'type="read"', text: 'A thread you have seen.', render: () => h(I.CommentPin, { type: 'read', avatars: [AK] }) },
        { name: 'Cooper', code: 'type="cooper"', text: 'A thread Cooper started or joined.', render: () => h(I.CommentPin, { type: 'cooper', avatars: [{ type: 'cooper' }, AK] }) },
        { name: 'Several authors', code: 'avatars={[…]}', text: 'Up to three people in the thread.', render: () => h(I.CommentPin, { avatars: [AK, SL, TB] }) },
        { name: 'Count', code: 'count={5}', text: 'Several threads rolled up on a collapsed node.', render: () => h(I.CommentPin, { count: 5 }) },
      ],
      states: [
        { name: 'Rest', text: 'The pin alone, on its anchor.', render: () => h(I.CommentPin, { avatars: [AK], preview }) },
        { name: 'Hover', code: 'state="hover"', text: 'Hover or focus opens a preview of the first comment.', render: () => h(I.CommentPin, { avatars: [AK], preview, state: 'hover' }) },
      ],
    },
  };
})();
