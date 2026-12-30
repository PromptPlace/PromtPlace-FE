import clsx from 'clsx';
import { useEffect } from 'react';

// 현행 정책 글은 운영 서버에만 있고 개발 서버와는 글 번호가 다르므로, 어느 서버에 연결된 배포에서든 같은 글이 열리도록 절대 주소를 쓴다.
// 운영 도메인을 www.floop.kr로 전환한 뒤에는 이 주소도 함께 바꿔야 한다.
const POLICY_ORIGIN = 'https://www.promptplace.kr';

const Footer = () => {
  const LINKS = [
    {
      href: `${POLICY_ORIGIN}/guide/notice/32`,
      label: '이용약관',
    },
    {
      href: `${POLICY_ORIGIN}/guide/notice/35`,
      label: '개인정보처리방침',
    },
    {
      href: `${POLICY_ORIGIN}/guide/notice/36`,
      label: '운영정책',
    },
  ];

  const CONTENTS = [
    {
      title: '회사명',
      content: '프롬프트 플레이스',
    },
    {
      title: '대표자',
      content: '안송연',
    },
    {
      title: '사업자 등록번호',
      content: '760-20-02108',
    },
    {
      title: '주소',
      content: '서울특별시 관악구 남부순환로 1895 2층 A127호',
    },
    {
      title: '전화번호',
      content: ' 070-8983-9738',
    },
    {
      title: '이메일',
      content: 'promptplace.official@gmail.com',
    },
  ];

  useEffect(() => {
    if (!window.Kakao) return;
    if (!window.Kakao.isInitialized()) {
      window.Kakao.init(import.meta.env.VITE_KAKAO_JAVASCRIPT_KEY);
    }
  }, []);

  // 카카오톡 채널 채팅
  const handleFollowChannel = () => {
    window.Kakao.Channel.chat({
      channelPublicId: `${import.meta.env.VITE_CHANNEL_PUBLIC_ID}`,
    });
  };

  return (
    <footer className="bg-background mt-[168px] px-[102px] max-lg:px-[40px] max-phone:px-[20px]">
      <nav className="pt-[32px] pb-[16px] flex gap-[20px]">
        {LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={clsx(
              link.label === '이용약관' ? 'pl-[0px]' : 'px-[20px]',
              'py-[12px] custom-h4 text-gray700 max-lg:text-[16px] max-phone:text-[14px] max-lg:px-[0px]',
            )}>
            {link.label}
          </a>
        ))}
        <div
          onClick={handleFollowChannel}
          className="cursor-pointer py-[12px] custom-h4 text-gray700 max-lg:text-[16px] max-phone:text-[14px] max-lg:px-[0px]">
          고객센터
        </div>
      </nav>

      <div className="flex flex-wrap gap-x-[20px] gap-y-[8px] max-lg:flex-col">
        {CONTENTS.map((content, idx, arr) => (
          <>
            <div
              className={clsx(
                'custom-body2 max-phone:text-[12px]',
                content.title === '대표자' && 'max-lg:hidden',
                idx === 0 && 'max-lg:flex gap-[20px]',
              )}
              key={content.title}>
              <div>
                <span className="text-gray700">{content.title}</span> :{' '}
                <span className="text-gray500">{content.content}</span>
              </div>

              {idx === 0 && (
                <div className="lg:hidden">
                  <span className="text-gray700">대표자</span> : <span className="text-gray500">안송연</span>
                </div>
              )}
            </div>

            {idx % 2 === 1 && idx !== arr.length - 1 && <div className="w-full max-lg:hidden"></div>}
          </>
        ))}
      </div>

      <div className="flex flex-col gap-[20px] mt-[64px] pb-[56px] text-gray700 custom-body3">
        <p>©PromptPlace. All rights reserved</p>
        <p>
          프롬프트 플레이스는 통신판매중개자로서 프롬프트 거래의 당사자가 아닙니다. 제작자가 등록한 프롬프트의 내용,
          품질 및 거래에 대한 모든 책임은 각 제작자에게 있습니다.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
