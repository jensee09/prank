// Antivirus programs such as Avast re-sign secure connections with their own certificate.
// Windows trusts it but Node does not, so calls to Cloudflare fail with "fetch failed".
// This also trusts the certificates Windows trusts. Certificate checks stay on.
import tls from 'node:tls';

if (process.platform === 'win32' && tls.setDefaultCACertificates) {   // needs Node 22.19+ or 24.5+
  tls.setDefaultCACertificates([...new Set([...tls.getCACertificates('default'), ...tls.getCACertificates('system')])]);
}
