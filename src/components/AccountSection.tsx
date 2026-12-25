import { useState } from 'react';
import { ChevronDown, ChevronUp, Copy } from 'lucide-react';
import { AccountItem, WEDDING_DATA } from '../data/wedding';
import { copyToClipboard } from '../utils/clipboard';
import { FadeSection } from './FadeSection';

interface AccountSectionProps {
  onToast: (message: string) => void;
}

export function AccountSection({ onToast }: AccountSectionProps) {
  const { accounts, wreathNotice } = WEDDING_DATA;
  const [openSide, setOpenSide] = useState<'groom' | 'bride' | null>(null);

  const toggleSide = (side: 'groom' | 'bride') => {
    setOpenSide((prev) => (prev === side ? null : side));
  };

  const handleCopy = async (item: AccountItem) => {
    const cleanNumber = item.number.replace(/\D/g, '');
    const ok = await copyToClipboard(cleanNumber);
    onToast(
      ok
        ? `${item.bank} ${item.holder} 계좌번호가 복사되었습니다`
        : '계좌번호 복사에 실패했습니다',
    );
  };

  const renderGroup = (
    side: 'groom' | 'bride',
    title: string,
    list: AccountItem[],
  ) => {
    const isOpen = openSide === side;
    return (
      <div className="accordion-group">
        <button
          type="button"
          className="accordion-head"
          aria-expanded={isOpen}
          onClick={() => toggleSide(side)}
        >
          <span>{title}</span>
          {isOpen ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
        </button>

        {isOpen && (
          <div className="accordion-body">
            {list.map((item) => (
              <div key={`${item.role}-${item.holder}`} className="account-row">
                <div className="account-info">
                  <div className="account-holder">
                    <span>{item.role}</span>
                    {item.holder}
                  </div>
                  <div className="account-number">
                    {item.bank} {item.number}
                  </div>
                </div>
                <div className="account-actions">
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => handleCopy(item)}
                  >
                    <Copy size={12} />
                    복사
                  </button>
                  {item.kakaoPayUrl && (
                    <a
                      href={item.kakaoPayUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kakaopay-btn"
                    >
                      카카오페이
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <FadeSection id="account">
      <p className="section-label">ACCOUNT</p>
      <h2 className="section-title">마음 전하실 곳</h2>
      <p className="account-desc">{accounts.description}</p>

      {renderGroup('groom', '신랑측 계좌번호', accounts.groom)}
      {renderGroup('bride', '신부측 계좌번호', accounts.bride)}

      {wreathNotice && <div className="wreath-notice">{wreathNotice}</div>}
    </FadeSection>
  );
}
