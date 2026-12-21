import { useState } from 'react';
import type { CredentialItem } from '../types/portfolio';
import { formatPortfolioDate, resolveAssetUrl } from '../utils/portfolio';
import { StatusLabel } from './StatusLabel';

interface CredentialCardProps {
  credential: CredentialItem;
}

export function CredentialCard({ credential }: CredentialCardProps) {
  const [thumbFailed, setThumbFailed] = useState(false);
  const fileUrl = resolveAssetUrl(credential.localFile);
  const previewUrl = resolveAssetUrl(credential.previewImage);
  const verifyUrl = resolveAssetUrl(credential.verificationUrl);
  const formattedDate = formatPortfolioDate(credential.date);

  const labelLower = credential.label.toLowerCase();
  const tone =
    labelLower.includes('badge') || labelLower.includes('attached')
      ? 'olive'
      : labelLower.includes('participation')
        ? 'neutral'
        : 'terracotta';

  return (
    <article className="card cred-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
        <StatusLabel label={credential.label} tone={tone} />
        {formattedDate && <span className="mono-meta">{formattedDate}</span>}
      </div>

      {previewUrl && !thumbFailed && (
        <a
          href={fileUrl ?? verifyUrl ?? previewUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src={previewUrl}
            alt={`${credential.title} badge or certificate preview`}
            className="cred-thumb"
            loading="lazy"
            onError={() => setThumbFailed(true)}
          />
        </a>
      )}

      <div>
        <h4 className="card-title" style={{ fontSize: '1.02rem', marginBottom: '2px' }}>
          {credential.title}
        </h4>
        <div className="muted-text" style={{ fontSize: '0.88rem' }}>
          {credential.provider}
        </div>
      </div>

      {credential.credentialId && (
        <div className="mono-meta">
          ID: {credential.credentialId}
          {credential.idVerificationNote ? ` (${credential.idVerificationNote})` : ''}
        </div>
      )}

      {credential.notes && (
        <p className="muted-text" style={{ margin: 0, fontSize: '0.84rem' }}>
          {credential.notes}
        </p>
      )}

      {(fileUrl || verifyUrl) && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            marginTop: 'auto',
            paddingTop: '6px',
            fontSize: '0.86rem',
          }}
        >
          {fileUrl && (
            <a href={fileUrl} target="_blank" rel="noopener noreferrer" className="text-link">
              View Certificate
            </a>
          )}
          {verifyUrl && (
            <a href={verifyUrl} target="_blank" rel="noopener noreferrer" className="text-link">
              Verify Link
            </a>
          )}
        </div>
      )}
    </article>
  );
}
