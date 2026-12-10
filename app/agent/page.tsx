import { permanentRedirect } from 'next/navigation';

// SimplifyQA MCP now lives at /mcp. Links and bookmarks to /agent are sent there
// with a permanent redirect, so there is one page for the product and no 404.
export default function AgentPage() {
  permanentRedirect('/mcp');
}
