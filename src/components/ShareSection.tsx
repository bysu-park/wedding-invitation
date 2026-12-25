import { Link2, MessageCircle } from 'lucide-react';
import { WEDDING_DATA } from '../data/wedding';
import { copyToClipboard } from '../utils/clipboard';

interface ShareSectionProps {
  onToast: (message: string) => void;
}

export function ShareSection({ onToast }: ShareSectionProps) {
  const { meta, groom, bride } = WEDDING_DATA;
  const shareUrl = meta.shareUrl || window.location.href;

  const handleCopyUrl = async () => {
    const ok = await copyToClipboard(shareUrl);
    onToast(ok ? '청첩장 링크가 복사되었습니다' : '링크 복사에 실패했습니다');
  };

  const handleKakaoShare = async () => {
    const absoluteImageUrl = meta.ogImage
      ? new URL(meta.ogImage, shareUrl).href
      : '';

    if (meta.kakaoJsKey && window.Kakao) {
      try {
        if (!window.Kakao.isInitialized()) {
          window.Kakao.init(meta.kakaoJsKey);
        }
        window.Kakao.Share.sendDefault({
          objectType: 'feed',
          content: {
            title: meta.title,
            description: meta.description,
            imageUrl: absoluteImageUrl,
            link: {
              mobileWebUrl: shareUrl,
              webUrl: shareUrl,
            },
          },
          buttons: [
            {
              title: '청첩장 보기',
              link: {
                mobileWebUrl: shareUrl,
                webUrl: shareUrl,
              },
            },
          ],
        });
        return;
      } catch {
        // Fallback below
      }
    }

    if (navigator.share) {
      try {
        await navigator.share({
          title: meta.title,
          text: meta.description,
          url: shareUrl,
        });
        return;
      } catch {
        return;
      }
    }

    await handleCopyUrl();
  };

  return (
    <div className="section-alt">
      <div className="share-section">
        <div className="share-btn-row">
          <button
            type="button"
            className="share-btn share-btn-kakao"
            onClick={handleKakaoShare}
          >
            <MessageCircle size={16} />
            카카오톡 공유
          </button>
          <button
            type="button"
            className="share-btn"
            onClick={handleCopyUrl}
          >
            <Link2 size={16} />
            링크 복사
          </button>
        </div>
      </div>

      <footer className="footer">
        © {groom.fullName} &amp; {bride.fullName}
      </footer>
    </div>
  );
}
