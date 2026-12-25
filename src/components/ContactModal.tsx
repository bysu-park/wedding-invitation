import { useEffect } from 'react';
import { MessageSquare, Phone, X } from 'lucide-react';
import { WEDDING_DATA } from '../data/wedding';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

interface ContactEntry {
  role: string;
  name: string;
  phone?: string;
  isDeceased?: boolean;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const { groom, bride } = WEDDING_DATA;

  const groomContacts: ContactEntry[] = [
    { role: '신랑', name: groom.fullName, phone: groom.phone },
    {
      role: '신랑 아버지',
      name: groom.father.name,
      phone: groom.father.phone,
      isDeceased: groom.father.isDeceased,
    },
    {
      role: '신랑 어머니',
      name: groom.mother.name,
      phone: groom.mother.phone,
      isDeceased: groom.mother.isDeceased,
    },
  ].filter((c) => !c.isDeceased && Boolean(c.phone));

  const brideContacts: ContactEntry[] = [
    { role: '신부', name: bride.fullName, phone: bride.phone },
    {
      role: '신부 아버지',
      name: bride.father.name,
      phone: bride.father.phone,
      isDeceased: bride.father.isDeceased,
    },
    {
      role: '신부 어머니',
      name: bride.mother.name,
      phone: bride.mother.phone,
      isDeceased: bride.mother.isDeceased,
    },
  ].filter((c) => !c.isDeceased && Boolean(c.phone));

  const renderRows = (list: ContactEntry[]) =>
    list.map((entry) => (
      <div key={`${entry.role}-${entry.name}`} className="contact-row">
        <div className="contact-meta">
          <span>{entry.role}</span>
          {entry.name}
        </div>
        <div className="contact-icons">
          <a
            href={`tel:${entry.phone}`}
            className="contact-icon-link"
            aria-label={`${entry.role} ${entry.name} 전화 걸기`}
          >
            <Phone size={15} />
          </a>
          <a
            href={`sms:${entry.phone}`}
            className="contact-icon-link"
            aria-label={`${entry.role} ${entry.name} 문자 보내기`}
          >
            <MessageSquare size={15} />
          </a>
        </div>
      </div>
    ));

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="연락하기"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-sheet">
        <div className="modal-header">
          <h3 className="modal-title">연락하기</h3>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="닫기"
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <p className="contact-group-title">신랑측</p>
          {renderRows(groomContacts)}

          <p className="contact-group-title" style={{ marginTop: 18 }}>
            신부측
          </p>
          {renderRows(brideContacts)}
        </div>
      </div>
    </div>
  );
}
