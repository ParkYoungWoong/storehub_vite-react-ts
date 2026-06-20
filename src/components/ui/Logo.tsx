// 중립 브랜드 마크 (상승 막대). 색은 currentColor를 상속하므로
// 호출부에서 text-brand / text-white 등으로 색을 지정한다.
export default function Logo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="currentColor"
      aria-hidden="true">
      <rect
        x="7"
        y="27"
        width="8"
        height="14"
        rx="3"
      />
      <rect
        x="20"
        y="17"
        width="8"
        height="24"
        rx="3"
      />
      <rect
        x="33"
        y="7"
        width="8"
        height="34"
        rx="3"
      />
    </svg>
  )
}
