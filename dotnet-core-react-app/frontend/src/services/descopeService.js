// Import Descope SDK
import '@descope/web-js-sdk'

// Initialize Descope SDK
export const sdk = window.Descope({ 
  projectId: 'P2dI0leWLEC45BDmfxeOCSSOWiCt', 
  persistTokens: true, 
  autoRefresh: true 
})

export default sdk
