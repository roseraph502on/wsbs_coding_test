import Image from 'next/image';
import SajuTable from '../components/SajuTable';

export default function Home() {
  return (
    <div
      className="relative mx-auto max-w-md aspect-[488/2486] bg-cover shadow-lg flex flex-col"
      style={{ backgroundImage: `url('/프론트엔드 소스코드 내보내기.png')` }}
      sizes="(max-width: 488px)100vw "
    >
      <div className="absolute w-[44%] h-6.6 top-41/118 left-2/14">
        <p className="text-[clamp(0.01rem,1vw+0.65rem,1rem)]">
          이제 본격적으로 
          <br />OO님의 사주팔자를 분석해볼 차례네요.
        </p>
      </div>
      <div className="absolute  w-[49%] h-6.6 top-54/100 left-2/14">
        <p className="text-[clamp(0.1rem,1vw+0.65rem,1.1rem)]"
        >제가 oo님의 사주를 보기 쉽게 표로 정리했어요</p>
      </div>
      <SajuTable />
    </div>
  );
}
