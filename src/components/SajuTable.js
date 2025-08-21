import React from 'react';

const SajuTable = () => {
  return (
    <div
      className="outline-2 w-[90%] aspect-[1/1.55] mt-auto mb-5 max-w-md mx-auto border-double shadow-md bg-cover bg-[url(/테이블BG.png)] flex flex-col 
"
    >
      {/* Header */}
      <div className="text-center p-4 border-b border-gray-200 mt-[7%]">
        <h2 className="text-[clamp(0.7rem,0.1vw+0.4rem,1.375rem)]">김로켓님의 사주</h2>
        <p className="text-font-semibold text-[clamp(1rem,0.1vw+0.4rem,1.375rem)]">
          1980년 8월 27일 08:10
        </p>
      </div>

      {/* Table */}
      <table className="w-[95%] h-max sm:h mx-auto text-center border-collapse">
        <thead>
          <tr className="">
            <th className="border-r-1"> </th>
            <th className="sajuHead">時</th>
            <th className="sajuHead">日</th>
            <th className="sajuHead">月</th>
            <th className="sajuHead">年</th>
          </tr>
        </thead>
        <tbody>
          {/* 十星 */}
          <tr>
            <td className="border  border-l-0 border-t-2 sajuText">
              十星
              <br />
              (십성)
            </td>
            <td className="sajuBody sajuText">
              傷官
              <br />
              (상관)
            </td>
            <td className="sajuBody   sajuText">
              比肩
              <br />
              (비견)
            </td>
            <td className="sajuBody   sajuText">
              傷官
              <br />
              (상관)
            </td>
            <td className="sajuBody   sajuText">
              傷官
              <br />
              (상관)
            </td>
          </tr>
          {/* 天干 */}
          <tr>
            <td className="border  border-l-0 sajuText">
              天干
              <br />
              (천간)
            </td>
            <td className="sajuBody  font-bold text-white">
              <div className="w-full h-full bg-stone-800 rounded-xl">
                <p className="sajuTextSm">임</p>
                壬<br />
                <span className="sajuText">(임수)</span>
              </div>
            </td>
            <td className="sajuBody  font-bold text-white">
              <div className="w-full h-full bg-red-500 rounded-xl">
                <p className="sajuTextSm">정</p>
                丁<br />
                <span className="sajuText">(정화)</span>
              </div>
            </td>
            <td className="sajuBody  font-bold text-white">
              <div className="w-full h-full bg-stone-800 rounded-xl">
                <p className="sajuTextSm">계</p>
                癸<br />
                <span className="sajuText">(계수)</span>
              </div>
            </td>
            <td className="sajuBody  font-bold text-white">
              <div className="w-full h-full bg-stone-800 rounded-xl">
                <p className="sajuTextSm">계</p>
                癸<br />
                <span className="sajuText">(계수)</span>
              </div>
            </td>
          </tr>
          {/* 地支 */}
          <tr>
            <td className="border border-l-0 sajuText">
              地支
              <br />
              (지지)
            </td>
            <td className="sajuBody font-bold text-white">
              <div className="w-full h-full bg-teal-600 rounded-xl">
                <p className="sajuTextSm">인</p>
                寅<br />
                <span className="sajuText">(인목)</span>
              </div>
            </td>
            <td className="sajuBody font-bold text-white">
              <div className="w-full h-full bg-red-600 rounded-xl">
                <p className="sajuTextSm">사</p>
                巳<br />
                <span className="sajuText">(사화)</span>
              </div>
            </td>
            <td className="sajuBody font-bold text-white">
              <div className="w-full h-full bg-stone-800 rounded-xl">
                <p className="sajuTextSm">해</p>
                亥<br />
                <span className="sajuText">(해수)</span>
              </div>
            </td>
            <td className="sajuBody  font-bold ">
              <div className="w-full h-full border-2 rounded-xl">
                <p className="sajuTextSm">유</p>
                酉<br />
                <span className="sajuText">(유금)</span>
              </div>
            </td>
          </tr>
          {/* 十星 */}
          <tr>
            <td className="border  border-l-0 sajuText">
              十星
              <br />
              (십성)
            </td>
            <td className="sajuBody  sajuText">
              比肩
              <br />
              (비견)
            </td>
            <td className="sajuBody  sajuText">
              劫財
              <br />
              (겁재)
            </td>
            <td className="sajuBody  sajuText">
              食神
              <br />
              (식신)
            </td>
            <td className="sajuBody  sajuText">
              偏財
              <br />
              (편재)
            </td>
          </tr>
          {/* 十二運星 */}
          <tr>
            <td className="border  border-l-0 sajuText">
              十二運星
              <br />
              (십이운성)
            </td>
            <td className="sajuBody  sajuText">
              死<br />
              (사)
            </td>
            <td className="sajuBody  sajuText">
              帝旺
              <br />
              (제왕)
            </td>
            <td className="sajuBody  sajuText">
              胎<br />
              (태)
            </td>
            <td className="sajuBody  sajuText">
              長生
              <br />
              (장생)
            </td>
          </tr>
          {/* 十二神殺 */}
          <tr>
            <td className="border  border-l-0 sajuText">
              十二神殺
              <br />
              (십이신살)
            </td>
            <td className="sajuBody  sajuText">
              劫殺
              <br />
              (겁살)
            </td>
            <td className="sajuBody  sajuText">
              地殺
              <br />
              (지살)
            </td>
            <td className="sajuBody  sajuText">
              驛馬殺
              <br />
              (역마살)
            </td>
            <td className="sajuBody  sajuText">
              將星殺
              <br />
              (장성살)
            </td>
          </tr>
          {/* 貴人 */}
          <tr>
            <td className="border  border-l-0 sajuText">
              貴人
              <br />
              (귀인)
            </td>
            <td className="sajuBody  sajuText">없음</td>
            <td className="sajuBody  sajuText">없음</td>
            <td className="sajuBody  sajuText">
              天乙
              <br />
              (천을귀인)
            </td>
            <td className="sajuBody  sajuText">
              天乙
              <br />
              (천을귀인)
              <br />
              太極
              <br />
              (태극귀인)
              <br />
              文昌
              <br />
              (문창귀인)
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default SajuTable;
