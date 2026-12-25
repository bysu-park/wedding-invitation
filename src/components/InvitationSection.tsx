import { Phone } from 'lucide-react';
import { ParentInfo, WEDDING_DATA } from '../data/wedding';
import { FadeSection } from './FadeSection';

interface InvitationSectionProps {
  onOpenContact: () => void;
}

function renderParentName(parent: ParentInfo) {
  return (
    <>
      {parent.isDeceased && <span className="deceased-mark">故</span>}
      {parent.name}
    </>
  );
}

export function InvitationSection({ onOpenContact }: InvitationSectionProps) {
  const { greeting, groom, bride } = WEDDING_DATA;

  return (
    <FadeSection id="invitation">
      <p className="section-label">{greeting.subtitle}</p>
      <h2 className="section-title">{greeting.title}</h2>

      <div className="greeting-body">
        {greeting.paragraphs.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      <div className="divider-line" aria-hidden="true" />

      <div className="parents-block">
        <div className="parent-row">
          <span className="parent-names">
            {renderParentName(groom.father)} · {renderParentName(groom.mother)}
          </span>
          <span className="parent-rel">의 {groom.relation}</span>
          <span className="child-name">{groom.firstName}</span>
        </div>
        <div className="parent-row">
          <span className="parent-names">
            {renderParentName(bride.father)} · {renderParentName(bride.mother)}
          </span>
          <span className="parent-rel">의 {bride.relation}</span>
          <span className="child-name">{bride.firstName}</span>
        </div>
      </div>

      <button
        type="button"
        className="contact-trigger-btn"
        onClick={onOpenContact}
      >
        <Phone size={15} />
        혼주 및 신랑·신부에게 연락하기
      </button>
    </FadeSection>
  );
}
