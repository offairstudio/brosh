import svgPaths from "./svg-8mmq8i36ym";
import imgContainer from "./7c023a6ea82749b5bc6bbe45714bbe1fba2ad252.png";
import imgImage from "./51c371c1edbcaedebe7320b4545b73d77c847af4.png";
import imgImage1 from "./34febba7b5d34c9c298261826951ea4db9d2529e.png";
import imgImageMax from "./e32db19e45d355f873dfc757f908d47d16e51f08.png";
import imgImage2 from "./7ed543622b45bd97d2367c31c81bc1235263e80c.png";
import imgImage3 from "./cf92487f7c4056cf74807dfd985dd8d1c801af6b.png";
import imgImage4 from "./be13e77fdff23e2eca3e4b8d39a04f4980580ae3.png";
import imgImage5 from "./141c93b1488e42e00beff60ed6db5845e82b7dfc.png";

function Icon() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Icon">
          <path d={svgPaths.p1a3fb600} id="Vector" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p3dc42780} id="Vector_2" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative shrink-0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[2px] items-center relative">
        <p className="font-['Heebo:Medium',sans-serif] leading-[16.5px] not-italic relative shrink-0 text-[#86868b] text-[11px] text-right whitespace-nowrap" dir="auto">
          יציאה
        </p>
        <Icon />
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#f5f5f7] content-stretch flex h-[36px] items-center justify-end px-[9px] relative rounded-[14px] shrink-0" data-name="Button">
      <Frame2 />
    </div>
  );
}

function Frame() {
  return (
    <div className="relative shrink-0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative">
        <Button />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex h-[25.5px] items-center relative shrink-0 w-full" data-name="Container">
      <Frame />
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[58.5px] relative shrink-0 w-[299px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-px pt-[20px] px-[20px] relative size-full">
        <Container2 />
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="h-[24px] relative shrink-0 w-[25px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 24">
        <g id="Icon">
          <path d={svgPaths.p2946de00} id="Vector" stroke="var(--stroke-0, #292524)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p15a616f0} id="Vector_2" stroke="var(--stroke-0, #292524)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Container6() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[48px]" data-name="Container">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgContainer} />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[9px] relative size-full">
        <Icon1 />
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" data-name="Container">
      <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#292524] text-[14px] tracking-[-0.1504px] whitespace-nowrap" dir="auto">
        ישראל ישראלי
      </p>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Container">
      <p className="font-['Menlo:Regular',sans-serif] leading-[16.5px] not-italic relative shrink-0 text-[#78716c] text-[11px] whitespace-nowrap">012345678</p>
    </div>
  );
}

function Container7() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2px] items-center relative">
        <Container8 />
        <Container9 />
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-center justify-center relative shrink-0 w-[233px]" data-name="Container">
      <Container6 />
      <Container7 />
    </div>
  );
}

function Image() {
  return (
    <div className="h-[170px] relative shrink-0 w-full" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
    </div>
  );
}

function CarBrandLogo() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip pb-px pt-[-33px] px-[-220px] relative rounded-[8px] shrink-0 size-[36px]" data-name="CarBrandLogo">
      <Image />
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[19.5px] not-italic relative shrink-0 text-[#292524] text-[13px] tracking-[-0.0762px] whitespace-nowrap" dir="auto">
        יונדאי איוניק 2024
      </p>
    </div>
  );
}

function Text() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative">
        <p className="font-['Menlo:Regular',sans-serif] leading-[15px] not-italic relative shrink-0 text-[#454545] text-[10px] whitespace-nowrap">234-56-789</p>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[15px] relative shrink-0 w-[2.719px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[15px] left-0 not-italic text-[#d6d3d1] text-[10px] top-0 tracking-[0.1172px] whitespace-nowrap">|</p>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative">
        <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#454545] text-[10px] tracking-[0.1172px] whitespace-nowrap" dir="auto">
          2,500 ק״מ
        </p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex gap-[6px] h-[30px] items-center justify-end relative shrink-0" data-name="Container">
      <Text />
      <Text1 />
      <Text2 />
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col h-[51.5px] items-end justify-center relative shrink-0" data-name="Container">
      <Container14 />
      <Container15 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col gap-[3px] items-center justify-center relative shrink-0" data-name="Container">
      <CarBrandLogo />
      <Container13 />
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Container">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[20px] text-black text-center tracking-[-0.1504px] whitespace-nowrap">₪189,000</p>
    </div>
  );
}

function Container11() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#f5f5f7] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[12px] relative w-full">
          <Container12 />
          <Container16 />
        </div>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#353535] text-[10px] tracking-[0.1172px] whitespace-nowrap" dir="auto">
        תקופה
      </p>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[19.5px] not-italic relative shrink-0 text-[#292524] text-[13px] tracking-[-0.0762px] whitespace-nowrap" dir="auto">
        60 חוד׳
      </p>
    </div>
  );
}

function Container18() {
  return (
    <div className="bg-[#f5f5f7] col-1 justify-self-stretch relative rounded-[8px] row-1 self-start shrink-0" data-name="Container">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[12px] relative w-full">
          <Container19 />
          <Container20 />
        </div>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#353535] text-[10px] tracking-[0.1172px] whitespace-nowrap" dir="auto">
        הלוואה
      </p>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] not-italic relative shrink-0 text-[#292524] text-[13px] tracking-[-0.0762px] whitespace-nowrap">₪189,000</p>
    </div>
  );
}

function Container21() {
  return (
    <div className="bg-[#f5f5f7] col-2 justify-self-stretch relative rounded-[8px] row-1 self-start shrink-0" data-name="Container">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[12px] relative w-full">
          <Container22 />
          <Container23 />
        </div>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#353535] text-[10px] tracking-[0.1172px] whitespace-nowrap" dir="auto">
        החזר חודשי
      </p>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] not-italic relative shrink-0 text-[#292524] text-[13px] tracking-[-0.0762px] whitespace-nowrap">₪3,654</p>
    </div>
  );
}

function Container24() {
  return (
    <div className="bg-[#f5f5f7] col-[1/span_2] justify-self-stretch relative rounded-[8px] row-2 self-start shrink-0" data-name="Container">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[12px] relative w-full">
          <Container25 />
          <Container26 />
        </div>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="gap-x-[12px] gap-y-[12px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] relative shrink-0 w-full" data-name="Container">
      <Container18 />
      <Container21 />
      <Container24 />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start pt-[13px] px-[16px] relative shrink-0 w-[265px]" data-name="Container">
      <Container11 />
      <Container17 />
    </div>
  );
}

function Container30() {
  return <div className="bg-[#009768] h-[5px] rounded-[33554400px] shrink-0 w-[36px]" data-name="Container" />;
}

function Container29() {
  return (
    <div className="bg-[#e5e5ea] flex-[1_0_0] h-[5px] min-h-px min-w-px relative rounded-[33554400px]" data-name="Container">
      <div className="flex flex-col items-end justify-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end justify-center pl-[33.609px] relative size-full">
          <Container30 />
        </div>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="flex-[1_0_0] h-[15px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container29 />
        <p className="font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[15px] not-italic relative shrink-0 text-[10px] text-black tracking-[0.1172px] whitespace-nowrap" dir="auto">
          סיכון נמוך
        </p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex h-[45.5px] items-center justify-between px-[16px] relative shrink-0 w-[265px]" data-name="Container">
      <Container28 />
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[16.5px] not-italic relative shrink-0 text-[11px] text-black tracking-[0.0645px] whitespace-nowrap" dir="auto">
        אחוז מימון 100% | קרוב לתקרת מדיניות
      </p>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex flex-col h-[37.5px] items-start pt-[11px] px-[16px] relative shrink-0 w-[265px]" data-name="Container">
      <Container32 />
    </div>
  );
}

function Container4() {
  return (
    <div className="bg-[rgba(255,255,255,0.8)] content-stretch flex flex-col items-center p-[12px] relative rounded-[16px] shrink-0 w-[267px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#f0f0f2] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Container5 />
      <Container10 />
      <Container27 />
      <Container31 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-end relative shrink-0">
      <p className="font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] not-italic relative shrink-0 text-[#86868b] text-[13px] tracking-[-0.0762px] whitespace-nowrap" dir="auto">
        פרטי הבקשה
      </p>
      <Container4 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d="M3.5 5.25L7 8.75L10.5 5.25" id="Vector" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function LoanSidebar1() {
  return (
    <div className="flex-[1_0_0] h-[15px] min-h-px min-w-px relative" data-name="LoanSidebar">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[15px] left-[30px] not-italic text-[#86868b] text-[10px] text-right top-0 tracking-[0.1172px] whitespace-nowrap" dir="auto">
          יד שניה
        </p>
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[20.656px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-full absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[19.5px] left-[21px] not-italic text-[#1d1d1f] text-[13px] text-right top-0 tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          רכב
        </p>
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p1767cf80} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p265dcb80} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M5.25 9.91667H8.75" id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p1b716100} id="Vector_4" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Container35() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[10px] shrink-0 size-[26px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[6px] relative size-full">
        <Icon3 />
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="h-[26px] relative shrink-0 w-[96.016px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center relative size-full">
        <LoanSidebar1 />
        <Text3 />
        <Container35 />
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute content-stretch flex h-[54px] items-center justify-between left-px px-[16px] top-px w-[273px]" data-name="Button">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-180">
          <Icon2 />
        </div>
      </div>
      <Container34 />
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[18px] relative shrink-0 w-[29.594px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[30px] not-italic text-[#1d1d1f] text-[12px] text-right top-0 whitespace-nowrap">2024</p>
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[18px] relative shrink-0 w-[26.203px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#8e8e93] text-[12px] top-0 whitespace-nowrap" dir="auto">
          שנתון
        </p>
      </div>
    </div>
  );
}

function DetailRow() {
  return (
    <div className="absolute content-stretch flex h-[28px] items-center justify-between left-[126.5px] top-0 w-[114.5px]" data-name="DetailRow">
      <Text4 />
      <Text5 />
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[66.234px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="-translate-x-full absolute font-['Menlo:Regular',sans-serif] leading-[16.5px] left-[67px] not-italic text-[#1d1d1f] text-[11px] text-right top-[-1px] whitespace-nowrap">234-56-789</p>
      </div>
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[18px] relative shrink-0 w-[23.328px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#8e8e93] text-[12px] top-0 whitespace-nowrap" dir="auto">
          רישוי
        </p>
      </div>
    </div>
  );
}

function DetailRow1() {
  return (
    <div className="absolute content-stretch flex h-[28px] items-center justify-between left-0 top-0 w-[114.5px]" data-name="DetailRow">
      <Text6 />
      <Text7 />
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[18px] relative shrink-0 w-[32.797px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[33px] not-italic text-[#1d1d1f] text-[12px] text-right top-0 whitespace-nowrap">2,500</p>
      </div>
    </div>
  );
}

function Text9() {
  return (
    <div className="h-[18px] relative shrink-0 w-[18.828px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#8e8e93] text-[12px] top-0 whitespace-nowrap" dir="auto">
          ק״מ
        </p>
      </div>
    </div>
  );
}

function DetailRow2() {
  return (
    <div className="absolute content-stretch flex h-[28px] items-center justify-between left-[126.5px] top-[28px] w-[114.5px]" data-name="DetailRow">
      <Text8 />
      <Text9 />
    </div>
  );
}

function Text10() {
  return (
    <div className="h-[18px] relative shrink-0 w-[26.156px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[27px] not-italic text-[#1d1d1f] text-[12px] text-right top-0 whitespace-nowrap">Auto</p>
      </div>
    </div>
  );
}

function Text11() {
  return (
    <div className="h-[18px] relative shrink-0 w-[13.859px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#8e8e93] text-[12px] top-0 whitespace-nowrap" dir="auto">
          גיר
        </p>
      </div>
    </div>
  );
}

function DetailRow3() {
  return (
    <div className="absolute content-stretch flex h-[28px] items-center justify-between left-0 top-[28px] w-[114.5px]" data-name="DetailRow">
      <Text10 />
      <Text11 />
    </div>
  );
}

function Text12() {
  return (
    <div className="h-[18px] relative shrink-0 w-[5.578px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[6px] not-italic text-[#1d1d1f] text-[12px] text-right top-0 whitespace-nowrap">1</p>
      </div>
    </div>
  );
}

function Text13() {
  return (
    <div className="h-[18px] relative shrink-0 w-[9.063px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#8e8e93] text-[12px] top-0 whitespace-nowrap" dir="auto">
          יד
        </p>
      </div>
    </div>
  );
}

function DetailRow4() {
  return (
    <div className="absolute content-stretch flex h-[28px] items-center justify-between left-[126.5px] top-[56px] w-[114.5px]" data-name="DetailRow">
      <Text12 />
      <Text13 />
    </div>
  );
}

function Text14() {
  return (
    <div className="h-[18px] relative shrink-0 w-[38.891px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[39px] not-italic text-[#1d1d1f] text-[12px] text-right top-0 whitespace-nowrap">private</p>
      </div>
    </div>
  );
}

function Text15() {
  return (
    <div className="h-[18px] relative shrink-0 w-[14.641px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#8e8e93] text-[12px] top-0 whitespace-nowrap" dir="auto">
          סוג
        </p>
      </div>
    </div>
  );
}

function DetailRow5() {
  return (
    <div className="absolute content-stretch flex h-[28px] items-center justify-between left-0 top-[56px] w-[114.5px]" data-name="DetailRow">
      <Text14 />
      <Text15 />
    </div>
  );
}

function Text16() {
  return (
    <div className="h-[18px] relative shrink-0 w-[38.891px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[39px] not-italic text-[#1d1d1f] text-[12px] text-right top-0 whitespace-nowrap">private</p>
      </div>
    </div>
  );
}

function Text17() {
  return (
    <div className="h-[18px] relative shrink-0 w-[29.094px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#8e8e93] text-[12px] top-0 whitespace-nowrap" dir="auto">
          בעלות
        </p>
      </div>
    </div>
  );
}

function DetailRow6() {
  return (
    <div className="absolute content-stretch flex h-[28px] items-center justify-between left-[126.5px] top-[84px] w-[114.5px]" data-name="DetailRow">
      <Text16 />
      <Text17 />
    </div>
  );
}

function LoanSidebar2() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] h-[112px] left-[17px] top-[57px] w-[241px]" data-name="LoanSidebar">
      <DetailRow />
      <DetailRow1 />
      <DetailRow2 />
      <DetailRow3 />
      <DetailRow4 />
      <DetailRow5 />
      <DetailRow6 />
    </div>
  );
}

function CollapsibleSection() {
  return (
    <div className="bg-[rgba(255,255,255,0.8)] h-[186px] relative rounded-[16px] shrink-0 w-full" data-name="CollapsibleSection">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Button1 />
        <LoanSidebar2 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#f0f0f2] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d="M3.5 5.25L7 8.75L10.5 5.25" id="Vector" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text18() {
  return (
    <div className="flex-[1_0_0] h-[19.5px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-full absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[19.5px] left-[64px] not-italic text-[#1d1d1f] text-[13px] text-right top-0 tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          בקשת מימון
        </p>
      </div>
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p35b13500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p32025800} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Container37() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[10px] shrink-0 size-[26px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[6px] relative size-full">
        <Icon5 />
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="h-[26px] relative shrink-0 w-[99.375px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center relative size-full">
        <Text18 />
        <Container37 />
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute content-stretch flex h-[54px] items-center justify-between left-px px-[16px] top-px w-[273px]" data-name="Button">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-180">
          <Icon4 />
        </div>
      </div>
      <Container36 />
    </div>
  );
}

function Text19() {
  return (
    <div className="h-[18px] relative shrink-0 w-[54.844px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[55px] not-italic text-[#1d1d1f] text-[12px] text-right top-0 whitespace-nowrap">₪189,000</p>
      </div>
    </div>
  );
}

function Text20() {
  return (
    <div className="h-[18px] relative shrink-0 w-[58.625px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#8e8e93] text-[12px] top-0 whitespace-nowrap" dir="auto">
          סכום הלוואה
        </p>
      </div>
    </div>
  );
}

function DetailRow7() {
  return (
    <div className="absolute content-stretch flex h-[28px] items-center justify-between left-[126.5px] top-0 w-[114.5px]" data-name="DetailRow">
      <Text19 />
      <Text20 />
    </div>
  );
}

function Text21() {
  return (
    <div className="h-[18px] relative shrink-0 w-[54.844px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[55px] not-italic text-[#1d1d1f] text-[12px] text-right top-0 whitespace-nowrap">₪189,000</p>
      </div>
    </div>
  );
}

function Text22() {
  return (
    <div className="h-[18px] relative shrink-0 w-[45px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#8e8e93] text-[12px] top-0 whitespace-nowrap" dir="auto">
          מחיר רכב
        </p>
      </div>
    </div>
  );
}

function DetailRow8() {
  return (
    <div className="absolute content-stretch flex h-[28px] items-center justify-between left-0 top-0 w-[114.5px]" data-name="DetailRow">
      <Text21 />
      <Text22 />
    </div>
  );
}

function Text23() {
  return (
    <div className="h-[18px] relative shrink-0 w-[37.656px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="-translate-x-full absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[18px] left-[38px] not-italic text-[#1d1d1f] text-[12px] text-right top-0 whitespace-nowrap" dir="auto">
          60 חוד׳
        </p>
      </div>
    </div>
  );
}

function Text24() {
  return (
    <div className="h-[18px] relative shrink-0 w-[31.063px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#8e8e93] text-[12px] top-0 whitespace-nowrap" dir="auto">
          תקופה
        </p>
      </div>
    </div>
  );
}

function DetailRow9() {
  return (
    <div className="absolute content-stretch flex h-[28px] items-center justify-between left-[126.5px] top-[28px] w-[114.5px]" data-name="DetailRow">
      <Text23 />
      <Text24 />
    </div>
  );
}

function Text25() {
  return (
    <div className="h-[18px] relative shrink-0 w-[41.672px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[42px] not-italic text-[#1d1d1f] text-[12px] text-right top-0 whitespace-nowrap">₪3,654</p>
      </div>
    </div>
  );
}

function Text26() {
  return (
    <div className="h-[18px] relative shrink-0 w-[56.016px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#8e8e93] text-[12px] top-0 whitespace-nowrap" dir="auto">
          החזר חודשי
        </p>
      </div>
    </div>
  );
}

function DetailRow10() {
  return (
    <div className="absolute content-stretch flex h-[28px] items-center justify-between left-0 top-[28px] w-[114.5px]" data-name="DetailRow">
      <Text25 />
      <Text26 />
    </div>
  );
}

function LoanSidebar3() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] h-[56px] left-[17px] top-[57px] w-[241px]" data-name="LoanSidebar">
      <DetailRow7 />
      <DetailRow8 />
      <DetailRow9 />
      <DetailRow10 />
    </div>
  );
}

function CollapsibleSection1() {
  return (
    <div className="bg-[rgba(255,255,255,0.8)] h-[130px] relative rounded-[16px] shrink-0 w-full" data-name="CollapsibleSection">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Button2 />
        <LoanSidebar3 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#f0f0f2] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d="M3.5 5.25L7 8.75L10.5 5.25" id="Vector" stroke="var(--stroke-0, #C7C7CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function LoanSidebar4() {
  return (
    <div className="flex-[1_0_0] h-[15px] min-h-px min-w-px relative" data-name="LoanSidebar">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[15px] left-[55px] not-italic text-[#86868b] text-[10px] text-right top-0 tracking-[0.1172px] whitespace-nowrap" dir="auto">
          ישראל ישראלי
        </p>
      </div>
    </div>
  );
}

function Text27() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[21.531px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-full absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[19.5px] left-[22px] not-italic text-[#1d1d1f] text-[13px] text-right top-0 tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          לווה
        </p>
      </div>
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p100e7280} id="Vector" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p38a00300} id="Vector_2" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Container39() {
  return (
    <div className="bg-[#f0f0f2] relative rounded-[10px] shrink-0 size-[26px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[6px] relative size-full">
        <Icon7 />
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="h-[26px] relative shrink-0 w-[122.391px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center relative size-full">
        <LoanSidebar4 />
        <Text27 />
        <Container39 />
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="h-[54px] relative shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[16px] relative size-full">
          <Icon6 />
          <Container38 />
        </div>
      </div>
    </div>
  );
}

function CollapsibleSection2() {
  return (
    <div className="bg-[rgba(255,255,255,0.8)] h-[56px] relative rounded-[16px] shrink-0 w-full" data-name="CollapsibleSection">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-px relative size-full">
          <Button3 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#f0f0f2] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] h-[412px] items-end relative shrink-0 w-full" data-name="Container">
      <CollapsibleSection />
      <CollapsibleSection1 />
      <CollapsibleSection2 />
    </div>
  );
}

function Container3() {
  return (
    <div className="flex-[934.5_0_0] min-h-px min-w-px relative w-[299px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-end px-[16px] relative size-full">
        <Frame1 />
        <Container33 />
      </div>
    </div>
  );
}

function LoanSidebar() {
  return (
    <div className="bg-white content-stretch flex flex-col h-[993px] items-start relative shrink-0 w-full" data-name="LoanSidebar">
      <Container1 />
      <Container3 />
    </div>
  );
}

function Sidebar() {
  return (
    <div className="bg-white content-stretch flex flex-col h-[993px] items-start relative shrink-0 w-[300px]" data-name="Sidebar">
      <div aria-hidden="true" className="absolute border-[#d2d2d7] border-r border-solid inset-[0_-1px_0_0] pointer-events-none shadow-[2px_0px_12px_0px_rgba(0,0,0,0.02)]" />
      <LoanSidebar />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Heading 1">
      <p className="font-['Fb_Cackau:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1d1d1f] text-[26px] text-right tracking-[-0.4342px] whitespace-nowrap" dir="auto">
        פרטים בסיסיים
      </p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Paragraph">
      <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[22.5px] not-italic relative shrink-0 text-[#86868b] text-[15px] tracking-[-0.2344px] whitespace-nowrap" dir="auto">
        בחר רכב ממאגר המגרש, מיבואנים, או הוסף רכב חדש
      </p>
    </div>
  );
}

function Step0VehicleSelection() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-end justify-center relative shrink-0 w-full" data-name="Step0VehicleSelection">
      <Heading />
      <Paragraph />
    </div>
  );
}

function Icon8() {
  return (
    <div className="absolute left-[129.81px] size-[13px] top-[10.5px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
        <g id="Icon">
          <path d={svgPaths.p2b89e180} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
          <path d={svgPaths.p7363180} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
          <path d="M6.5 1.625V8.125" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
        </g>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div className="bg-[#9d2ded] h-[34px] relative rounded-[14px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] shrink-0 w-[158.813px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon8 />
        <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[18px] left-[70.5px] not-italic text-[12px] text-center text-white top-[8px] whitespace-nowrap" dir="auto">
          העלאת מסמכים עכשיו
        </p>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#1d1d1f] text-[14px] tracking-[-0.1504px] whitespace-nowrap" dir="auto">
        השלמה אוטומטית עם AI
      </p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Paragraph">
      <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[19.5px] not-italic relative shrink-0 text-[#86868b] text-[12px] whitespace-nowrap" dir="auto">
        העלו מסמכים והמערכת תמשוך מהם מידע ותמלא את השדות עבורך, כדי להאיץ את הזנת הפרטים.
      </p>
    </div>
  );
}

function Container42() {
  return (
    <div className="flex-[563.188_0_0] h-[42.5px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2px] items-start relative size-full">
        <Container43 />
        <Paragraph1 />
      </div>
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_496_4236)" id="Icon">
          <path d={svgPaths.p24941500} id="Vector" stroke="var(--stroke-0, #9D2DED)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M16.6667 2.5V5.83333" id="Vector_2" stroke="var(--stroke-0, #9D2DED)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M18.3333 4.16667H15" id="Vector_3" stroke="var(--stroke-0, #9D2DED)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M3.33333 14.1667V15.8333" id="Vector_4" stroke="var(--stroke-0, #9D2DED)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M4.16667 15H2.5" id="Vector_5" stroke="var(--stroke-0, #9D2DED)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
        <defs>
          <clipPath id="clip0_496_4236">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container44() {
  return (
    <div className="bg-[rgba(175,82,222,0.1)] relative rounded-[14px] shrink-0 size-[44px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[12px] relative size-full">
        <Icon9 />
      </div>
    </div>
  );
}

function Step1InitialDetails() {
  return (
    <div className="h-[78px] relative rounded-[16px] shrink-0 w-full" data-name="Step1InitialDetails" style={{ backgroundImage: "linear-gradient(270deg, rgb(243, 232, 255) 0%, rgb(244, 234, 255) 14.286%, rgb(245, 236, 255) 28.571%, rgb(246, 238, 255) 42.857%, rgb(248, 239, 255) 57.143%, rgb(249, 241, 255) 71.429%, rgb(250, 243, 255) 85.714%, rgb(251, 245, 255) 100%)" }}>
      <div aria-hidden="true" className="absolute border border-[rgba(175,82,222,0.2)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_4px_0px_rgba(175,82,222,0.06)]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[17px] py-px relative size-full">
          <Button4 />
          <Container42 />
          <Container44 />
        </div>
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[24px] left-0 not-italic text-[#1d1d1f] text-[16px] top-0 tracking-[-0.7125px] whitespace-nowrap" dir="auto">
          פרטי לווה
        </p>
      </div>
    </div>
  );
}

function Icon10() {
  return (
    <div className="relative shrink-0 size-[15px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
        <g id="Icon">
          <path d={svgPaths.p3b9d0f80} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d={svgPaths.p2ec9be80} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

function Container47() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[8.5px] relative size-full">
        <Icon10 />
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="h-[32px] relative shrink-0 w-[102.969px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Heading2 />
        <Container47 />
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="h-[65px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-px pl-[703.031px] pr-[24px] relative size-full">
          <Container46 />
        </div>
      </div>
    </div>
  );
}

function Text28() {
  return (
    <div className="h-[16px] relative shrink-0 w-[5.672px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#ff3b30] text-[12px] whitespace-nowrap">*</p>
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="flex-[1_0_0] h-[19.5px] min-h-px min-w-px relative" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-0 not-italic text-[#86868b] text-[13px] top-0 tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          שם פרטי
        </p>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[54.563px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <Text28 />
        <Label />
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[186.094px] pr-[4px] relative size-full">
          <Container50 />
        </div>
      </div>
    </div>
  );
}

function TextInput() {
  return (
    <div className="absolute bg-[#f5f5f7] content-stretch flex h-[44px] items-center justify-end left-0 overflow-clip pl-[40px] pr-[16px] rounded-[14px] top-0 w-[244.656px]" data-name="Text Input">
      <p className="font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.3125px] whitespace-nowrap" dir="auto">
        ישראל
      </p>
    </div>
  );
}

function Container51() {
  return <div className="absolute left-[232.66px] size-0 top-[22px]" data-name="Container" />;
}

function Icon11() {
  return (
    <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="Icon">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute inset-[8.33%_8.32%_8.33%_8.34%]" data-name="Vector">
          <div className="absolute inset-[-5%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8336 12.8336">
              <path d={svgPaths.p2c24b780} id="Vector" stroke="var(--stroke-0, #AF52DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[12.5%_16.67%_70.83%_83.33%]" data-name="Vector">
          <div className="absolute inset-[-25%_-0.58px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.16667 3.5">
              <path d="M0.583333 0.583333V2.91667" id="Vector" stroke="var(--stroke-0, #AF52DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[79.17%] left-3/4 right-[8.33%] top-[20.83%]" data-name="Vector">
          <div className="absolute inset-[-0.58px_-25%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.5 1.16667">
              <path d="M2.91667 0.583333H0.583333" id="Vector" stroke="var(--stroke-0, #AF52DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[70.83%_83.33%_20.83%_16.67%]" data-name="Vector">
          <div className="absolute inset-[-50%_-0.58px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.16667 2.33333">
              <path d="M0.583333 0.583333V1.75" id="Vector" stroke="var(--stroke-0, #AF52DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-1/4 left-[12.5%] right-[79.17%] top-3/4" data-name="Vector">
          <div className="absolute inset-[-0.58px_-50%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.33333 1.16667">
              <path d="M1.75 0.583333H0.583333" id="Vector" stroke="var(--stroke-0, #AF52DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function SlotClone() {
  return (
    <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="SlotClone">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <Icon11 />
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="absolute content-stretch flex items-center left-[12px] size-[14px] top-[15px]" data-name="Container">
      <SlotClone />
    </div>
  );
}

function SmartInput() {
  return (
    <div className="h-[44px] relative shrink-0 w-full" data-name="SmartInput">
      <TextInput />
      <Container51 />
      <Container52 />
    </div>
  );
}

function InputWrapper() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] h-[71.5px] items-start left-[561.34px] top-[24px] w-[244.656px]" data-name="InputWrapper">
      <Container49 />
      <SmartInput />
    </div>
  );
}

function Text29() {
  return (
    <div className="h-[16px] relative shrink-0 w-[5.672px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#ff3b30] text-[12px] whitespace-nowrap">*</p>
      </div>
    </div>
  );
}

function Label1() {
  return (
    <div className="flex-[1_0_0] h-[19.5px] min-h-px min-w-px relative" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-0 not-italic text-[#86868b] text-[13px] top-0 tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          שם משפחה
        </p>
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[69.516px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <Text29 />
        <Label1 />
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[171.156px] pr-[4px] relative size-full">
          <Container54 />
        </div>
      </div>
    </div>
  );
}

function TextInput1() {
  return (
    <div className="absolute bg-[#f5f5f7] content-stretch flex h-[44px] items-center justify-end left-0 overflow-clip pl-[40px] pr-[16px] rounded-[14px] top-0 w-[244.672px]" data-name="Text Input">
      <p className="font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.3125px] whitespace-nowrap" dir="auto">
        ישראלי
      </p>
    </div>
  );
}

function Container55() {
  return <div className="absolute left-[232.67px] size-0 top-[22px]" data-name="Container" />;
}

function Icon12() {
  return (
    <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="Icon">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute inset-[8.33%_8.32%_8.33%_8.34%]" data-name="Vector">
          <div className="absolute inset-[-5%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8336 12.8336">
              <path d={svgPaths.p2c24b780} id="Vector" stroke="var(--stroke-0, #AF52DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[12.5%_16.67%_70.83%_83.33%]" data-name="Vector">
          <div className="absolute inset-[-25%_-0.58px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.16667 3.5">
              <path d="M0.583333 0.583333V2.91667" id="Vector" stroke="var(--stroke-0, #AF52DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[79.17%] left-3/4 right-[8.33%] top-[20.83%]" data-name="Vector">
          <div className="absolute inset-[-0.58px_-25%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.5 1.16667">
              <path d="M2.91667 0.583333H0.583333" id="Vector" stroke="var(--stroke-0, #AF52DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[70.83%_83.33%_20.83%_16.67%]" data-name="Vector">
          <div className="absolute inset-[-50%_-0.58px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.16667 2.33333">
              <path d="M0.583333 0.583333V1.75" id="Vector" stroke="var(--stroke-0, #AF52DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-1/4 left-[12.5%] right-[79.17%] top-3/4" data-name="Vector">
          <div className="absolute inset-[-0.58px_-50%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.33333 1.16667">
              <path d="M1.75 0.583333H0.583333" id="Vector" stroke="var(--stroke-0, #AF52DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function SlotClone1() {
  return (
    <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="SlotClone">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <Icon12 />
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="absolute content-stretch flex items-center left-[12px] size-[14px] top-[15px]" data-name="Container">
      <SlotClone1 />
    </div>
  );
}

function SmartInput1() {
  return (
    <div className="h-[44px] relative shrink-0 w-full" data-name="SmartInput">
      <TextInput1 />
      <Container55 />
      <Container56 />
    </div>
  );
}

function InputWrapper1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] h-[71.5px] items-start left-[292.67px] top-[24px] w-[244.672px]" data-name="InputWrapper">
      <Container53 />
      <SmartInput1 />
    </div>
  );
}

function Text30() {
  return (
    <div className="h-[16px] relative shrink-0 w-[5.672px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#ff3b30] text-[12px] whitespace-nowrap">*</p>
      </div>
    </div>
  );
}

function Label2() {
  return (
    <div className="flex-[1_0_0] h-[19.5px] min-h-px min-w-px relative" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-0 not-italic text-[#86868b] text-[13px] top-0 tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          תעודת זהות
        </p>
      </div>
    </div>
  );
}

function Container58() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[70.922px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <Text30 />
        <Label2 />
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[169.75px] pr-[4px] relative size-full">
          <Container58 />
        </div>
      </div>
    </div>
  );
}

function TextInput2() {
  return (
    <div className="absolute bg-[#f5f5f7] content-stretch flex h-[44px] items-center justify-end left-0 overflow-clip pl-[40px] pr-[16px] rounded-[14px] top-0 w-[244.672px]" data-name="Text Input">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.3125px] whitespace-nowrap">012345678</p>
    </div>
  );
}

function Container59() {
  return <div className="absolute left-[232.67px] size-0 top-[22px]" data-name="Container" />;
}

function Icon13() {
  return (
    <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="Icon">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute inset-[8.33%_8.32%_8.33%_8.34%]" data-name="Vector">
          <div className="absolute inset-[-5%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8336 12.8336">
              <path d={svgPaths.p2c24b780} id="Vector" stroke="var(--stroke-0, #AF52DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[12.5%_16.67%_70.83%_83.33%]" data-name="Vector">
          <div className="absolute inset-[-25%_-0.58px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.16667 3.5">
              <path d="M0.583333 0.583333V2.91667" id="Vector" stroke="var(--stroke-0, #AF52DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-[79.17%] left-3/4 right-[8.33%] top-[20.83%]" data-name="Vector">
          <div className="absolute inset-[-0.58px_-25%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.5 1.16667">
              <path d="M2.91667 0.583333H0.583333" id="Vector" stroke="var(--stroke-0, #AF52DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[70.83%_83.33%_20.83%_16.67%]" data-name="Vector">
          <div className="absolute inset-[-50%_-0.58px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.16667 2.33333">
              <path d="M0.583333 0.583333V1.75" id="Vector" stroke="var(--stroke-0, #AF52DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-1/4 left-[12.5%] right-[79.17%] top-3/4" data-name="Vector">
          <div className="absolute inset-[-0.58px_-50%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.33333 1.16667">
              <path d="M1.75 0.583333H0.583333" id="Vector" stroke="var(--stroke-0, #AF52DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function SlotClone2() {
  return (
    <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="SlotClone">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <Icon13 />
      </div>
    </div>
  );
}

function Container60() {
  return (
    <div className="absolute content-stretch flex items-center left-[12px] size-[14px] top-[15px]" data-name="Container">
      <SlotClone2 />
    </div>
  );
}

function SmartInput2() {
  return (
    <div className="h-[44px] relative shrink-0 w-full" data-name="SmartInput">
      <TextInput2 />
      <Container59 />
      <Container60 />
    </div>
  );
}

function InputWrapper2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] h-[71.5px] items-start left-[24px] top-[24px] w-[244.672px]" data-name="InputWrapper">
      <Container57 />
      <SmartInput2 />
    </div>
  );
}

function Text31() {
  return (
    <div className="h-[16px] relative shrink-0 w-[5.672px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#ff3b30] text-[12px] whitespace-nowrap">*</p>
      </div>
    </div>
  );
}

function Label3() {
  return (
    <div className="flex-[1_0_0] h-[19.5px] min-h-px min-w-px relative" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-0 not-italic text-[#86868b] text-[13px] top-0 tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          טלפון נייד
        </p>
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[57.953px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <Text31 />
        <Label3 />
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[182.703px] pr-[4px] relative size-full">
          <Container62 />
        </div>
      </div>
    </div>
  );
}

function TextInput3() {
  return <div className="absolute bg-[#f5f5f7] h-[44px] left-0 rounded-[14px] top-0 w-[244.656px]" data-name="Text Input" />;
}

function Container63() {
  return <div className="absolute left-[232.66px] size-0 top-[22px]" data-name="Container" />;
}

function Container64() {
  return <div className="absolute left-[12px] size-0 top-[22px]" data-name="Container" />;
}

function SmartInput3() {
  return (
    <div className="h-[44px] relative shrink-0 w-full" data-name="SmartInput">
      <TextInput3 />
      <Container63 />
      <Container64 />
    </div>
  );
}

function InputWrapper3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] h-[71.5px] items-start left-[561.34px] top-[115.5px] w-[244.656px]" data-name="InputWrapper">
      <Container61 />
      <SmartInput3 />
    </div>
  );
}

function Label4() {
  return (
    <div className="flex-[1_0_0] h-[19.5px] min-h-px min-w-px relative" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-0 not-italic text-[#86868b] text-[13px] top-0 tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          תאריך לידה
        </p>
      </div>
    </div>
  );
}

function Container66() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[59.266px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <Label4 />
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[181.406px] pr-[4px] relative size-full">
          <Container66 />
        </div>
      </div>
    </div>
  );
}

function DatePicker() {
  return <div className="absolute bg-[#f5f5f7] h-[44px] left-0 rounded-[14px] top-0 w-[244.672px]" data-name="Date Picker" />;
}

function Container67() {
  return <div className="absolute left-[232.67px] size-0 top-[22px]" data-name="Container" />;
}

function SlotClone3() {
  return <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px" data-name="SlotClone" />;
}

function Container68() {
  return (
    <div className="absolute content-stretch flex items-center left-[12px] size-[14px] top-[15px]" data-name="Container">
      <SlotClone3 />
    </div>
  );
}

function SmartInput4() {
  return (
    <div className="h-[44px] relative shrink-0 w-full" data-name="SmartInput">
      <DatePicker />
      <Container67 />
      <Container68 />
    </div>
  );
}

function InputWrapper4() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] h-[71.5px] items-start left-[292.67px] top-[115.5px] w-[244.672px]" data-name="InputWrapper">
      <Container65 />
      <SmartInput4 />
    </div>
  );
}

function Container48() {
  return (
    <div className="h-[211px] relative shrink-0 w-full" data-name="Container">
      <InputWrapper />
      <InputWrapper1 />
      <InputWrapper2 />
      <InputWrapper3 />
      <InputWrapper4 />
    </div>
  );
}

function FormSection() {
  return (
    <div className="bg-white h-[278px] relative rounded-[16px] shrink-0 w-full" data-name="FormSection">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-px relative size-full">
          <Container45 />
          <Container48 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Heading3() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[24px] left-0 not-italic text-[#1d1d1f] text-[16px] top-0 tracking-[-0.7125px] whitespace-nowrap" dir="auto">
          פרטי בנק
        </p>
      </div>
    </div>
  );
}

function Icon14() {
  return (
    <div className="relative shrink-0 size-[15px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
        <g id="Icon">
          <path d="M1.875 13.75H13.125" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M3.75 11.25V6.875" id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M6.25 11.25V6.875" id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M8.75 11.25V6.875" id="Vector_4" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M11.25 11.25V6.875" id="Vector_5" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d={svgPaths.p16a2c80} id="Vector_6" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

function Container71() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[8.5px] relative size-full">
        <Icon14 />
      </div>
    </div>
  );
}

function Container70() {
  return (
    <div className="h-[32px] relative shrink-0 w-[101.422px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Heading3 />
        <Container71 />
      </div>
    </div>
  );
}

function Container69() {
  return (
    <div className="h-[65px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-px pl-[704.578px] pr-[24px] relative size-full">
          <Container70 />
        </div>
      </div>
    </div>
  );
}

function Label5() {
  return (
    <div className="flex-[1_0_0] h-[19.5px] min-h-px min-w-px relative" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-0 not-italic text-[#86868b] text-[13px] top-0 tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          שם הבנק
        </p>
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[46.891px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <Label5 />
      </div>
    </div>
  );
}

function Container73() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[193.766px] pr-[4px] relative size-full">
          <Container74 />
        </div>
      </div>
    </div>
  );
}

function TextInput4() {
  return (
    <div className="absolute bg-[#f5f5f7] content-stretch flex h-[44px] items-center justify-end left-0 overflow-clip px-[16px] rounded-[14px] top-0 w-[244.656px]" data-name="Text Input">
      <p className="font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[16px] text-[rgba(134,134,139,0.5)] text-right tracking-[-0.3125px] whitespace-nowrap" dir="auto">
        לדוגמה: לאומי
      </p>
    </div>
  );
}

function Container75() {
  return <div className="absolute left-[232.66px] size-0 top-[22px]" data-name="Container" />;
}

function Container76() {
  return <div className="absolute left-[12px] size-0 top-[22px]" data-name="Container" />;
}

function SmartInput5() {
  return (
    <div className="h-[44px] relative shrink-0 w-full" data-name="SmartInput">
      <TextInput4 />
      <Container75 />
      <Container76 />
    </div>
  );
}

function InputWrapper5() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] h-[71.5px] items-start left-[561.34px] top-[24px] w-[244.656px]" data-name="InputWrapper">
      <Container73 />
      <SmartInput5 />
    </div>
  );
}

function Label6() {
  return (
    <div className="flex-[1_0_0] h-[19.5px] min-h-px min-w-px relative" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-0 not-italic text-[#86868b] text-[13px] top-0 tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          סניף
        </p>
      </div>
    </div>
  );
}

function Container78() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[22.625px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <Label6 />
      </div>
    </div>
  );
}

function Container77() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[218.047px] pr-[4px] relative size-full">
          <Container78 />
        </div>
      </div>
    </div>
  );
}

function TextInput5() {
  return (
    <div className="absolute bg-[#f5f5f7] content-stretch flex h-[44px] items-center justify-end left-0 overflow-clip px-[16px] rounded-[14px] top-0 w-[244.672px]" data-name="Text Input">
      <p className="font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[16px] text-[rgba(134,134,139,0.5)] text-right tracking-[-0.3125px] whitespace-nowrap" dir="auto">
        מספר סניף
      </p>
    </div>
  );
}

function Container79() {
  return <div className="absolute left-[232.67px] size-0 top-[22px]" data-name="Container" />;
}

function Container80() {
  return <div className="absolute left-[12px] size-0 top-[22px]" data-name="Container" />;
}

function SmartInput6() {
  return (
    <div className="h-[44px] relative shrink-0 w-full" data-name="SmartInput">
      <TextInput5 />
      <Container79 />
      <Container80 />
    </div>
  );
}

function InputWrapper6() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] h-[71.5px] items-start left-[292.67px] top-[24px] w-[244.672px]" data-name="InputWrapper">
      <Container77 />
      <SmartInput6 />
    </div>
  );
}

function Label7() {
  return (
    <div className="flex-[1_0_0] h-[19.5px] min-h-px min-w-px relative" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-0 not-italic text-[#86868b] text-[13px] top-0 tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          מספר חשבון
        </p>
      </div>
    </div>
  );
}

function Container82() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[62.75px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <Label7 />
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[177.922px] pr-[4px] relative size-full">
          <Container82 />
        </div>
      </div>
    </div>
  );
}

function TextInput6() {
  return (
    <div className="absolute bg-[#f5f5f7] content-stretch flex h-[44px] items-center justify-end left-0 overflow-clip px-[16px] rounded-[14px] top-0 w-[244.672px]" data-name="Text Input">
      <p className="font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[16px] text-[rgba(134,134,139,0.5)] text-right tracking-[-0.3125px] whitespace-nowrap" dir="auto">
        מספר חשבון
      </p>
    </div>
  );
}

function Container83() {
  return <div className="absolute left-[232.67px] size-0 top-[22px]" data-name="Container" />;
}

function Container84() {
  return <div className="absolute left-[12px] size-0 top-[22px]" data-name="Container" />;
}

function SmartInput7() {
  return (
    <div className="h-[44px] relative shrink-0 w-full" data-name="SmartInput">
      <TextInput6 />
      <Container83 />
      <Container84 />
    </div>
  );
}

function InputWrapper7() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] h-[71.5px] items-start left-[24px] top-[24px] w-[244.672px]" data-name="InputWrapper">
      <Container81 />
      <SmartInput7 />
    </div>
  );
}

function Container72() {
  return (
    <div className="h-[119.5px] relative shrink-0 w-full" data-name="Container">
      <InputWrapper5 />
      <InputWrapper6 />
      <InputWrapper7 />
    </div>
  );
}

function FormSection1() {
  return (
    <div className="bg-white h-[186.5px] relative rounded-[16px] shrink-0 w-full" data-name="FormSection">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-px relative size-full">
          <Container69 />
          <Container72 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Heading4() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[24px] left-0 not-italic text-[#1d1d1f] text-[16px] top-0 tracking-[-0.7125px] whitespace-nowrap" dir="auto">
          בקשת מימון
        </p>
      </div>
    </div>
  );
}

function Icon15() {
  return (
    <div className="relative shrink-0 size-[15px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
        <g id="Icon">
          <path d={svgPaths.p104f5600} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M5 3.75H10" id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M10 8.75V11.25" id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M10 6.25H10.0063" id="Vector_4" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M7.5 6.25H7.50625" id="Vector_5" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M5 6.25H5.00625" id="Vector_6" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M7.5 8.75H7.50625" id="Vector_7" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M5 8.75H5.00625" id="Vector_8" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M7.5 11.25H7.50625" id="Vector_9" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M5 11.25H5.00625" id="Vector_10" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

function Container87() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[8.5px] relative size-full">
        <Icon15 />
      </div>
    </div>
  );
}

function Container86() {
  return (
    <div className="h-[32px] relative shrink-0 w-[117.797px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Heading4 />
        <Container87 />
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="absolute content-stretch flex h-[65px] items-center justify-between left-px pb-px pl-[688.203px] pr-[24px] top-px w-[830px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-b border-solid inset-0 pointer-events-none" />
      <Container86 />
    </div>
  );
}

function Text32() {
  return (
    <div className="h-[24px] relative shrink-0 w-[75.078px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] left-0 not-italic text-[#1d1d1f] text-[16px] top-0 tracking-[-0.3125px] whitespace-nowrap">₪189,000</p>
      </div>
    </div>
  );
}

function Text33() {
  return (
    <div className="flex-[1_0_0] h-[19.5px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-0 not-italic text-[#1a1a1a] text-[13px] top-0 tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          מחיר רכב
        </p>
      </div>
    </div>
  );
}

function Icon16() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p35b13500} id="Vector" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p32025800} id="Vector_2" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Container92() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[70.563px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Text33 />
        <Icon16 />
      </div>
    </div>
  );
}

function Container91() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Text32 />
      <Container92 />
    </div>
  );
}

function Container90() {
  return (
    <div className="bg-white h-[58px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e0e0e0] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="content-stretch flex flex-col items-start pb-px pt-[17px] px-[17px] relative size-full">
        <Container91 />
      </div>
    </div>
  );
}

function Text34() {
  return (
    <div className="h-[30px] relative shrink-0 w-[92.375px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[30px] left-0 not-italic text-[20px] text-black top-0 tracking-[-0.4492px] whitespace-nowrap">₪189,000</p>
      </div>
    </div>
  );
}

function Text35() {
  return (
    <div className="flex-[1_0_0] h-[19.5px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-0 not-italic text-[#1a1a1a] text-[13px] top-0 tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          סכום הלוואה
        </p>
      </div>
    </div>
  );
}

function Icon17() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p35b13500} id="Vector" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p32025800} id="Vector_2" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Container95() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[85.328px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Text35 />
        <Icon17 />
      </div>
    </div>
  );
}

function Container94() {
  return (
    <div className="absolute content-stretch flex h-[30px] items-center justify-between left-[17px] top-[17px] w-[468px]" data-name="Container">
      <Text34 />
      <Container95 />
    </div>
  );
}

function Slider() {
  return <div className="absolute bg-[#1250ff] h-[6px] left-[17px] rounded-[33554400px] top-[67px] w-[468px]" data-name="Slider" />;
}

function Text36() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[50.797px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.5px] left-0 not-italic text-[#86868b] text-[11px] top-0 tracking-[0.0645px] whitespace-nowrap">₪189,000</p>
      </div>
    </div>
  );
}

function Text37() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[45.172px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.5px] left-0 not-italic text-[#86868b] text-[11px] top-0 tracking-[0.0645px] whitespace-nowrap">₪20,000</p>
      </div>
    </div>
  );
}

function Container96() {
  return (
    <div className="absolute content-stretch flex h-[16.5px] items-start justify-between left-[17px] top-[81px] w-[468px]" data-name="Container">
      <Text36 />
      <Text37 />
    </div>
  );
}

function Container93() {
  return (
    <div className="bg-white h-[114.5px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e0e0e0] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container94 />
      <Slider />
      <Container96 />
    </div>
  );
}

function Text38() {
  return (
    <div className="h-[30px] relative shrink-0 w-[25.547px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[30px] left-0 not-italic text-[#1d1d1f] text-[20px] top-0 tracking-[-0.4492px] whitespace-nowrap">60</p>
      </div>
    </div>
  );
}

function Text39() {
  return (
    <div className="flex-[1_0_0] h-[19.5px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-0 not-italic text-[#1a1a1a] text-[13px] top-0 tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          תקופה (חודשים)
        </p>
      </div>
    </div>
  );
}

function Icon18() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d="M4.66667 1.16667V3.5" id="Vector" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M9.33333 1.16667V3.5" id="Vector_2" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p24a2b500} id="Vector_3" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M1.75 5.83333H12.25" id="Vector_4" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Container99() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[106.906px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Text39 />
        <Icon18 />
      </div>
    </div>
  );
}

function Container98() {
  return (
    <div className="absolute content-stretch flex h-[30px] items-center justify-between left-[17px] top-[17px] w-[468px]" data-name="Container">
      <Text38 />
      <Container99 />
    </div>
  );
}

function Slider1() {
  return <div className="absolute bg-[#1250ff] h-[6px] left-[17px] rounded-[33554400px] top-[67px] w-[468px]" data-name="Slider" />;
}

function Text40() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[19.156px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.5px] left-0 not-italic text-[#86868b] text-[11px] top-0 tracking-[0.0645px] whitespace-nowrap">100</p>
      </div>
    </div>
  );
}

function Text41() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[11.875px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.5px] left-0 not-italic text-[#86868b] text-[11px] top-0 tracking-[0.0645px] whitespace-nowrap">12</p>
      </div>
    </div>
  );
}

function Container100() {
  return (
    <div className="absolute content-stretch flex h-[16.5px] items-start justify-between left-[17px] top-[81px] w-[468px]" data-name="Container">
      <Text40 />
      <Text41 />
    </div>
  );
}

function Container97() {
  return (
    <div className="bg-white h-[114.5px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e0e0e0] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container98 />
      <Slider1 />
      <Container100 />
    </div>
  );
}

function Container89() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] h-[311px] items-start left-[280px] top-0 w-[502px]" data-name="Container">
      <Container90 />
      <Container93 />
      <Container97 />
    </div>
  );
}

function FinancingRequestModule() {
  return (
    <div className="absolute h-[311px] left-[24px] top-[24px] w-[782px]" data-name="FinancingRequestModule">
      <Container89 />
    </div>
  );
}

function Container88() {
  return (
    <div className="absolute h-[359px] left-px top-[66px] w-[830px]" data-name="Container">
      <FinancingRequestModule />
    </div>
  );
}

function Heading5() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[22.5px] left-[143.17px] not-italic text-[#1a1a1a] text-[15px] top-[-1px] tracking-[-0.2344px] whitespace-nowrap" dir="auto">
        סיכום בקשה
      </p>
    </div>
  );
}

function Container101() {
  return (
    <div className="h-[55.5px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col items-start pb-px pt-[20px] px-[20px] relative size-full">
        <Heading5 />
      </div>
    </div>
  );
}

function Container104() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] left-[109.3px] not-italic text-[#57534d] text-[11px] text-center top-0 tracking-[0.3395px] uppercase whitespace-nowrap" dir="auto">
        החזר חודשי משוער
      </p>
    </div>
  );
}

function Container105() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[48px] left-[109.55px] not-italic text-[#1250ff] text-[32px] text-center top-0 tracking-[-0.3938px] whitespace-nowrap">₪3,654</p>
    </div>
  );
}

function Container106() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-1/2 absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[16.5px] left-[109.17px] not-italic text-[#79716b] text-[11px] text-center top-0 tracking-[0.0645px] whitespace-nowrap" dir="auto">
        לתקופה של 60 חודשים
      </p>
    </div>
  );
}

function Container103() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[89px] items-start relative shrink-0 w-full" data-name="Container">
      <Container104 />
      <Container105 />
      <Container106 />
    </div>
  );
}

function Container102() {
  return (
    <div className="h-[126px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col items-start pb-px pt-[20px] px-[20px] relative size-full">
        <Container103 />
      </div>
    </div>
  );
}

function Text42() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[62.438px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] left-0 not-italic text-[#1a1a1a] text-[13px] top-0 tracking-[-0.0762px] whitespace-nowrap">₪189,000</p>
      </div>
    </div>
  );
}

function Text43() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[48.672px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#767676] text-[13px] top-0 tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          מחיר רכב
        </p>
      </div>
    </div>
  );
}

function Container108() {
  return (
    <div className="content-stretch flex h-[19.5px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Text42 />
      <Text43 />
    </div>
  );
}

function Text44() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[62.438px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] left-0 not-italic text-[13px] text-black top-0 tracking-[-0.0762px] whitespace-nowrap">₪189,000</p>
      </div>
    </div>
  );
}

function Text45() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[63.438px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#767676] text-[13px] top-0 tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          סכום הלוואה
        </p>
      </div>
    </div>
  );
}

function Container109() {
  return (
    <div className="content-stretch flex h-[19.5px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Text44 />
      <Text45 />
    </div>
  );
}

function Text46() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[60.063px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[19.5px] left-0 not-italic text-[#1a1a1a] text-[13px] top-0 tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          60 חודשים
        </p>
      </div>
    </div>
  );
}

function Text47() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[33.641px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#767676] text-[13px] top-0 tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          תקופה
        </p>
      </div>
    </div>
  );
}

function Container110() {
  return (
    <div className="content-stretch flex h-[19.5px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Text46 />
      <Text47 />
    </div>
  );
}

function Container107() {
  return (
    <div className="h-[122.5px] relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[12px] items-start pt-[20px] px-[20px] relative size-full">
        <Container108 />
        <Container109 />
        <Container110 />
      </div>
    </div>
  );
}

function LiveSummary() {
  return (
    <div className="absolute bg-white h-[306px] left-[25px] rounded-[16px] top-[90px] w-[260px]" data-name="LiveSummary">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Container101 />
        <Container102 />
        <Container107 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e0e0e0] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function FormSection2() {
  return (
    <div className="bg-white h-[426px] relative rounded-[16px] shrink-0 w-full" data-name="FormSection">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Container85 />
        <Container88 />
        <LiveSummary />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Icon19() {
  return (
    <div className="absolute left-[91.72px] size-[11px] top-[6.75px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
        <g clipPath="url(#clip0_496_4167)" id="Icon">
          <path d={svgPaths.pafdad80} id="Vector" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.916667" />
          <path d={svgPaths.p2c06ee00} id="Vector_2" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.916667" />
        </g>
        <defs>
          <clipPath id="clip0_496_4167">
            <rect fill="white" height="11" width="11" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icon20() {
  return (
    <div className="absolute left-[10px] size-[10px] top-[7.25px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="Icon">
          <path d="M2.5 3.75L5 6.25L7.5 3.75" id="Vector" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.833333" />
        </g>
      </svg>
    </div>
  );
}

function Button5() {
  return (
    <div className="bg-[#f5f5f7] h-[24.5px] relative rounded-[8px] shrink-0 w-[112.719px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon19 />
        <p className="-translate-x-1/2 absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-[56px] not-italic text-[#86868b] text-[11px] text-center top-[4px] tracking-[0.0645px] whitespace-nowrap" dir="auto">
          שידור במקביל
        </p>
        <Icon20 />
      </div>
    </div>
  );
}

function Heading6() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[24px] left-[88.09px] not-italic text-[#1d1d1f] text-[16px] top-0 tracking-[-0.7125px] whitespace-nowrap" dir="auto">
        הצהרת סוכן
      </p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[16.5px] left-0 not-italic text-[#86868b] text-[11px] top-0 tracking-[0.0645px] whitespace-nowrap" dir="auto">
        יש לאשר הצהרה עבור כל חברת מימון
      </p>
    </div>
  );
}

function Container113() {
  return (
    <div className="flex-[1_0_0] h-[40.5px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Heading6 />
        <Paragraph2 />
      </div>
    </div>
  );
}

function Icon21() {
  return (
    <div className="relative shrink-0 size-[15px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
        <g clipPath="url(#clip0_496_4146)" id="Icon">
          <path d={svgPaths.p23143900} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d={svgPaths.p2f5fe380} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d={svgPaths.p5b00d00} id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M6.25 3.75H8.75" id="Vector_4" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M6.25 6.25H8.75" id="Vector_5" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M6.25 8.75H8.75" id="Vector_6" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M6.25 11.25H8.75" id="Vector_7" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
        <defs>
          <clipPath id="clip0_496_4146">
            <rect fill="white" height="15" width="15" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container114() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[8.5px] relative size-full">
        <Icon21 />
      </div>
    </div>
  );
}

function Container112() {
  return (
    <div className="h-[40.5px] relative shrink-0 w-[205.406px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Container113 />
        <Container114 />
      </div>
    </div>
  );
}

function Container111() {
  return (
    <div className="h-[73.5px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-px px-[24px] relative size-full">
          <Button5 />
          <Container112 />
        </div>
      </div>
    </div>
  );
}

function Text48() {
  return (
    <div className="absolute h-[39px] left-0 top-0 w-[557px]" data-name="Text">
      <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[0.33px] not-italic text-[#86868b] text-[12px] top-0 w-[557px]" dir="auto">
        אני מאשר/ת כי זיהיתי את הלקוח בהתאם לנהלי החברה, וידאתי את נכונות הפרטים שהוזנו, והלקוח הסכים להגשת בקשה לבדיקת זכאות מול גופי המימון הנבחרים.
      </p>
    </div>
  );
}

function Checkbox() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[20px]" data-name="Checkbox">
      <div aria-hidden="true" className="absolute border-2 border-[#d2d2d7] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container117() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[569px] size-[20px] top-[2px]" data-name="Container">
      <Checkbox />
    </div>
  );
}

function Container116() {
  return (
    <div className="flex-[606_0_0] h-[39px] min-h-px min-w-px relative" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f0f0f2] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text48 />
        <Container117 />
      </div>
    </div>
  );
}

function Text49() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[80px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[21px] left-[22.38px] not-italic text-[#86868b] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap" dir="auto">
          מימון ישיר
        </p>
      </div>
    </div>
  );
}

function Container118() {
  return (
    <div className="h-[21px] relative shrink-0 w-[80px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Text49 />
      </div>
    </div>
  );
}

function Image1() {
  return (
    <div className="relative shrink-0 size-[64px]" data-name="Image (מימון ישיר)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage1} />
    </div>
  );
}

function SupplierLogo() {
  return (
    <div className="bg-white opacity-35 relative rounded-[14px] shrink-0 size-[64px]" data-name="SupplierLogo">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <Image1 />
      </div>
    </div>
  );
}

function Label8() {
  return (
    <div className="bg-white h-[97px] relative shrink-0 w-full" data-name="Label">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center pb-px px-[24px] relative size-full">
          <Container116 />
          <Container118 />
          <SupplierLogo />
        </div>
      </div>
    </div>
  );
}

function Text50() {
  return (
    <div className="absolute h-[39px] left-0 top-0 w-[557px]" data-name="Text">
      <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[0.33px] not-italic text-[#86868b] text-[12px] top-0 w-[557px]" dir="auto">
        אני מאשר/ת כי זיהיתי את הלקוח בהתאם לנהלי החברה, וידאתי את נכונות הפרטים שהוזנו, והלקוח הסכים להגשת בקשה לבדיקת זכאות מול גופי המימון הנבחרים.
      </p>
    </div>
  );
}

function Checkbox1() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[20px]" data-name="Checkbox">
      <div aria-hidden="true" className="absolute border-2 border-[#d2d2d7] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container120() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[569px] size-[20px] top-[2px]" data-name="Container">
      <Checkbox1 />
    </div>
  );
}

function Container119() {
  return (
    <div className="flex-[606_0_0] h-[39px] min-h-px min-w-px relative" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f0f0f2] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text50 />
        <Container120 />
      </div>
    </div>
  );
}

function Text51() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[80px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[21px] left-[52.19px] not-italic text-[#86868b] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap" dir="auto">
          פמלי
        </p>
      </div>
    </div>
  );
}

function Container121() {
  return (
    <div className="h-[21px] relative shrink-0 w-[80px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Text51 />
      </div>
    </div>
  );
}

function SupplierLogo1() {
  return (
    <div className="bg-[#f0f0f0] opacity-35 relative rounded-[14px] shrink-0 size-[64px]" data-name="SupplierLogo">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[21px] not-italic relative shrink-0 text-[#aaa] text-[14px] tracking-[-0.1504px] whitespace-nowrap">FM</p>
      </div>
    </div>
  );
}

function Label9() {
  return (
    <div className="bg-white h-[97px] relative shrink-0 w-full" data-name="Label">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center pb-px px-[24px] relative size-full">
          <Container119 />
          <Container121 />
          <SupplierLogo1 />
        </div>
      </div>
    </div>
  );
}

function Text52() {
  return (
    <div className="absolute h-[39px] left-0 top-0 w-[557px]" data-name="Text">
      <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[0.33px] not-italic text-[#86868b] text-[12px] top-0 w-[557px]" dir="auto">
        אני מאשר/ת כי זיהיתי את הלקוח בהתאם לנהלי החברה, וידאתי את נכונות הפרטים שהוזנו, והלקוח הסכים להגשת בקשה לבדיקת זכאות מול גופי המימון הנבחרים.
      </p>
    </div>
  );
}

function Checkbox2() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[20px]" data-name="Checkbox">
      <div aria-hidden="true" className="absolute border-2 border-[#d2d2d7] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container123() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[569px] size-[20px] top-[2px]" data-name="Container">
      <Checkbox2 />
    </div>
  );
}

function Container122() {
  return (
    <div className="flex-[606_0_0] h-[39px] min-h-px min-w-px relative" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f0f0f2] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text52 />
        <Container123 />
      </div>
    </div>
  );
}

function Text53() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[80px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[21px] left-[22.58px] not-italic text-[#86868b] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap" dir="auto">
          כלל ביטוח
        </p>
      </div>
    </div>
  );
}

function Container124() {
  return (
    <div className="h-[21px] relative shrink-0 w-[80px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Text53 />
      </div>
    </div>
  );
}

function ClalSvgLogo() {
  return (
    <div className="relative shrink-0 size-[44.797px]" data-name="ClalSvgLogo">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44.7969 44.7969">
        <g clipPath="url(#clip0_496_4155)" id="ClalSvgLogo">
          <path d={svgPaths.p38e4acc0} fill="var(--fill-0, #2C2A33)" id="Vector" />
          <path d={svgPaths.p110cf500} fill="var(--fill-0, #2C2A33)" id="Vector_2" />
          <path d={svgPaths.p170c4180} fill="var(--fill-0, #2C2A33)" id="Vector_3" />
          <path d={svgPaths.p19fa8880} fill="var(--fill-0, #3D6CED)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_496_4155">
            <rect fill="white" height="44.7969" width="44.7969" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function SupplierLogo2() {
  return (
    <div className="bg-white opacity-35 relative rounded-[14px] shrink-0 size-[64px]" data-name="SupplierLogo">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip pl-[9.609px] pr-[9.594px] relative rounded-[inherit] size-full">
        <ClalSvgLogo />
      </div>
    </div>
  );
}

function Label10() {
  return (
    <div className="bg-white h-[97px] relative shrink-0 w-full" data-name="Label">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center pb-px px-[24px] relative size-full">
          <Container122 />
          <Container124 />
          <SupplierLogo2 />
        </div>
      </div>
    </div>
  );
}

function Text54() {
  return (
    <div className="absolute h-[39px] left-0 top-0 w-[557px]" data-name="Text">
      <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[0.33px] not-italic text-[#86868b] text-[12px] top-0 w-[557px]" dir="auto">
        אני מאשר/ת כי זיהיתי את הלקוח בהתאם לנהלי החברה, וידאתי את נכונות הפרטים שהוזנו, והלקוח הסכים להגשת בקשה לבדיקת זכאות מול גופי המימון הנבחרים.
      </p>
    </div>
  );
}

function Checkbox3() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[20px]" data-name="Checkbox">
      <div aria-hidden="true" className="absolute border-2 border-[#d2d2d7] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container126() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[569px] size-[20px] top-[2px]" data-name="Container">
      <Checkbox3 />
    </div>
  );
}

function Container125() {
  return (
    <div className="flex-[606_0_0] h-[39px] min-h-px min-w-px relative" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f0f0f2] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text54 />
        <Container126 />
      </div>
    </div>
  );
}

function Text55() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[80px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] left-[51.95px] not-italic text-[#86868b] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap">Max</p>
      </div>
    </div>
  );
}

function Container127() {
  return (
    <div className="h-[21px] relative shrink-0 w-[80px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Text55 />
      </div>
    </div>
  );
}

function ImageMax() {
  return (
    <div className="relative shrink-0 size-[64px]" data-name="Image (Max)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImageMax} />
    </div>
  );
}

function SupplierLogo3() {
  return (
    <div className="bg-white opacity-35 relative rounded-[14px] shrink-0 size-[64px]" data-name="SupplierLogo">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <ImageMax />
      </div>
    </div>
  );
}

function Label11() {
  return (
    <div className="bg-white h-[97px] relative shrink-0 w-full" data-name="Label">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center pb-px px-[24px] relative size-full">
          <Container125 />
          <Container127 />
          <SupplierLogo3 />
        </div>
      </div>
    </div>
  );
}

function Text56() {
  return (
    <div className="absolute h-[39px] left-0 top-0 w-[557px]" data-name="Text">
      <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[0.33px] not-italic text-[#86868b] text-[12px] top-0 w-[557px]" dir="auto">
        אני מאשר/ת כי זיהיתי את הלקוח בהתאם לנהלי החברה, וידאתי את נכונות הפרטים שהוזנו, והלקוח הסכים להגשת בקשה לבדיקת זכאות מול גופי המימון הנבחרים.
      </p>
    </div>
  );
}

function Checkbox4() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[20px]" data-name="Checkbox">
      <div aria-hidden="true" className="absolute border-2 border-[#d2d2d7] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container129() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[569px] size-[20px] top-[2px]" data-name="Container">
      <Checkbox4 />
    </div>
  );
}

function Container128() {
  return (
    <div className="flex-[606_0_0] h-[39px] min-h-px min-w-px relative" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f0f0f2] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text56 />
        <Container129 />
      </div>
    </div>
  );
}

function Text57() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[80px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[21px] left-[48.98px] not-italic text-[#86868b] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap" dir="auto">
          הראל
        </p>
      </div>
    </div>
  );
}

function Container130() {
  return (
    <div className="h-[21px] relative shrink-0 w-[80px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Text57 />
      </div>
    </div>
  );
}

function Image2() {
  return (
    <div className="relative shrink-0 size-[64px]" data-name="Image (הראל)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage2} />
    </div>
  );
}

function SupplierLogo4() {
  return (
    <div className="bg-white opacity-35 relative rounded-[14px] shrink-0 size-[64px]" data-name="SupplierLogo">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <Image2 />
      </div>
    </div>
  );
}

function Label12() {
  return (
    <div className="bg-white h-[97px] relative shrink-0 w-full" data-name="Label">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center pb-px px-[24px] relative size-full">
          <Container128 />
          <Container130 />
          <SupplierLogo4 />
        </div>
      </div>
    </div>
  );
}

function Text58() {
  return (
    <div className="absolute h-[39px] left-0 top-0 w-[557px]" data-name="Text">
      <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[0.33px] not-italic text-[#86868b] text-[12px] top-0 w-[557px]" dir="auto">
        אני מאשר/ת כי זיהיתי את הלקוח בהתאם לנהלי החברה, וידאתי את נכונות הפרטים שהוזנו, והלקוח הסכים להגשת בקשה לבדיקת זכאות מול גופי המימון הנבחרים.
      </p>
    </div>
  );
}

function Checkbox5() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[20px]" data-name="Checkbox">
      <div aria-hidden="true" className="absolute border-2 border-[#d2d2d7] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container132() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[569px] size-[20px] top-[2px]" data-name="Container">
      <Checkbox5 />
    </div>
  );
}

function Container131() {
  return (
    <div className="flex-[606_0_0] h-[39px] min-h-px min-w-px relative" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f0f0f2] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text58 />
        <Container132 />
      </div>
    </div>
  );
}

function Text59() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[80px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[21px] left-[50.14px] not-italic text-[#86868b] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap" dir="auto">
          מגדל
        </p>
      </div>
    </div>
  );
}

function Container133() {
  return (
    <div className="h-[21px] relative shrink-0 w-[80px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Text59 />
      </div>
    </div>
  );
}

function Image3() {
  return (
    <div className="relative shrink-0 size-[64px]" data-name="Image (מגדל)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage3} />
    </div>
  );
}

function SupplierLogo5() {
  return (
    <div className="bg-white opacity-35 relative rounded-[14px] shrink-0 size-[64px]" data-name="SupplierLogo">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <Image3 />
      </div>
    </div>
  );
}

function Label13() {
  return (
    <div className="bg-white h-[97px] relative shrink-0 w-full" data-name="Label">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center pb-px px-[24px] relative size-full">
          <Container131 />
          <Container133 />
          <SupplierLogo5 />
        </div>
      </div>
    </div>
  );
}

function Text60() {
  return (
    <div className="absolute h-[39px] left-0 top-0 w-[557px]" data-name="Text">
      <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[0.33px] not-italic text-[#86868b] text-[12px] top-0 w-[557px]" dir="auto">
        אני מאשר/ת כי זיהיתי את הלקוח בהתאם לנהלי החברה, וידאתי את נכונות הפרטים שהוזנו, והלקוח הסכים להגשת בקשה לבדיקת זכאות מול גופי המימון הנבחרים.
      </p>
    </div>
  );
}

function Checkbox6() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[20px]" data-name="Checkbox">
      <div aria-hidden="true" className="absolute border-2 border-[#d2d2d7] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container135() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[569px] size-[20px] top-[2px]" data-name="Container">
      <Checkbox6 />
    </div>
  );
}

function Container134() {
  return (
    <div className="flex-[606_0_0] h-[39px] min-h-px min-w-px relative" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f0f0f2] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text60 />
        <Container135 />
      </div>
    </div>
  );
}

function Text61() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[80px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[21px] left-[46.05px] not-italic text-[#86868b] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap" dir="auto">
          מנורה
        </p>
      </div>
    </div>
  );
}

function Container136() {
  return (
    <div className="h-[21px] relative shrink-0 w-[80px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Text61 />
      </div>
    </div>
  );
}

function Image4() {
  return (
    <div className="relative shrink-0 size-[64px]" data-name="Image (מנורה)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage4} />
    </div>
  );
}

function SupplierLogo6() {
  return (
    <div className="bg-white opacity-35 relative rounded-[14px] shrink-0 size-[64px]" data-name="SupplierLogo">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <Image4 />
      </div>
    </div>
  );
}

function Label14() {
  return (
    <div className="bg-white h-[97px] relative shrink-0 w-full" data-name="Label">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center pb-px px-[24px] relative size-full">
          <Container134 />
          <Container136 />
          <SupplierLogo6 />
        </div>
      </div>
    </div>
  );
}

function Text62() {
  return (
    <div className="absolute h-[39px] left-0 top-0 w-[557px]" data-name="Text">
      <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[0.33px] not-italic text-[#86868b] text-[12px] top-0 w-[557px]" dir="auto">
        אני מאשר/ת כי זיהיתי את הלקוח בהתאם לנהלי החברה, וידאתי את נכונות הפרטים שהוזנו, והלקוח הסכים להגשת בקשה לבדיקת זכאות מול גופי המימון הנבחרים.
      </p>
    </div>
  );
}

function Checkbox7() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[20px]" data-name="Checkbox">
      <div aria-hidden="true" className="absolute border-2 border-[#d2d2d7] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container138() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[569px] size-[20px] top-[2px]" data-name="Container">
      <Checkbox7 />
    </div>
  );
}

function Container137() {
  return (
    <div className="flex-[606_0_0] h-[39px] min-h-px min-w-px relative" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f0f0f2] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text62 />
        <Container138 />
      </div>
    </div>
  );
}

function Text63() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[80px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[21px] left-[45.95px] not-italic text-[#86868b] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap" dir="auto">
          פניקס
        </p>
      </div>
    </div>
  );
}

function Container139() {
  return (
    <div className="h-[21px] relative shrink-0 w-[80px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Text63 />
      </div>
    </div>
  );
}

function Image5() {
  return (
    <div className="relative shrink-0 size-[64px]" data-name="Image (פניקס)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage5} />
    </div>
  );
}

function SupplierLogo7() {
  return (
    <div className="bg-white opacity-35 relative rounded-[14px] shrink-0 size-[64px]" data-name="SupplierLogo">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <Image5 />
      </div>
    </div>
  );
}

function Label15() {
  return (
    <div className="bg-white h-[96px] relative shrink-0 w-full" data-name="Label">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[24px] relative size-full">
          <Container137 />
          <Container139 />
          <SupplierLogo7 />
        </div>
      </div>
    </div>
  );
}

function Container115() {
  return (
    <div className="content-stretch flex flex-col h-[775px] items-start relative shrink-0 w-full" data-name="Container">
      <Label8 />
      <Label9 />
      <Label10 />
      <Label11 />
      <Label12 />
      <Label13 />
      <Label14 />
      <Label15 />
    </div>
  );
}

function Text64() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[70.422px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[16.5px] left-0 not-italic text-[#86868b] text-[11px] top-0 tracking-[0.0645px] whitespace-nowrap" dir="auto">
          0 מתוך 8 אושרו
        </p>
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="h-[18px] relative shrink-0 w-[42.797px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[18px] left-[21.5px] not-italic text-[12px] text-black text-center top-0 whitespace-nowrap" dir="auto">
          אשר הכל
        </p>
      </div>
    </div>
  );
}

function Container140() {
  return (
    <div className="bg-[#fafafa] h-[43px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pt-px px-[24px] relative size-full">
          <Text64 />
          <Button6 />
        </div>
      </div>
    </div>
  );
}

function Step1InitialDetails1() {
  return (
    <div className="bg-white h-[893.5px] relative rounded-[16px] shrink-0 w-full" data-name="Step1InitialDetails">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-px relative size-full">
          <Container111 />
          <Container115 />
          <Container140 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(210,210,215,0.3)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_2px_12px_0px_rgba(0,0,0,0.03)]" />
    </div>
  );
}

function Paragraph3() {
  return <div className="absolute h-[35.75px] left-0 top-[72px] w-[360px]" data-name="Paragraph" />;
}

function Icon22() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_496_4140)" id="Icon">
          <path d={svgPaths.p22f0380} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M14.5693 1.43133L7.276 8.724" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
        <defs>
          <clipPath id="clip0_496_4140">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button7() {
  return (
    <div className="absolute bg-[#1250ff] content-stretch flex gap-[12px] items-center justify-end left-0 opacity-30 px-[16px] py-[12px] rounded-[14px] top-[16px]" data-name="Button">
      <p className="font-['Heebo:Medium',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[13px] text-center text-white whitespace-nowrap" dir="auto">
        שדר ועבור לשלב הבא
      </p>
      <Icon22 />
    </div>
  );
}

function Step1InitialDetails2() {
  return (
    <div className="h-[107.75px] relative shrink-0 w-full" data-name="Step1InitialDetails">
      <Paragraph3 />
      <p className="-translate-x-full absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[17.875px] left-[806.68px] not-italic text-[#86868b] text-[11px] text-right top-[22.08px] tracking-[0.0645px] w-[547.824px]" dir="auto">
        הערכים שהוגדרו כאן משמשים כמסגרת לבקשה. התנאים הסופיים — ריבית, עמלות ולוח סילוקין — ייקבעו ישירות מול חברת המימון.
      </p>
      <Button7 />
    </div>
  );
}

function Container41() {
  return (
    <div className="relative shrink-0 w-[832px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative w-full">
        <Step0VehicleSelection />
        <Step1InitialDetails />
        <FormSection />
        <FormSection1 />
        <FormSection2 />
        <Step1InitialDetails1 />
        <Step1InitialDetails2 />
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="bg-white flex-[1647_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center overflow-clip pt-[24px] relative rounded-[inherit] w-full">
        <Container41 />
      </div>
    </div>
  );
}

function ManualFormView() {
  return (
    <div className="bg-[#f7f5f4] content-stretch flex flex-[1_0_0] items-center justify-center min-h-px min-w-px overflow-clip relative" data-name="ManualFormView">
      <Container40 />
    </div>
  );
}

function MainContent1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px min-w-px overflow-clip relative" data-name="Main Content">
      <ManualFormView />
    </div>
  );
}

function Text65() {
  return <div className="bg-[#c7c7cc] rounded-[33554400px] shrink-0 size-[6px]" data-name="Text" />;
}

function StatusBadge() {
  return (
    <div className="bg-[#f5f5f7] content-stretch flex gap-[5px] items-center px-[10px] py-[2px] relative rounded-[33554400px] shrink-0" data-name="StatusBadge">
      <p className="font-['Heebo:Medium',sans-serif] leading-[16.5px] not-italic relative shrink-0 text-[#86868b] text-[11px] text-right whitespace-nowrap" dir="auto">
        טיוטה
      </p>
      <Text65 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="relative shrink-0" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center justify-center relative">
        <StatusBadge />
        <p className="font-['Fb_Cackau:Bold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#2c2c2c] text-[20px] whitespace-nowrap" dir="auto">
          בקשה חדשה
        </p>
      </div>
    </div>
  );
}

function Container142() {
  return (
    <div className="content-stretch flex gap-[12px] h-[25.5px] items-center justify-end relative shrink-0 w-full" data-name="Container">
      <Heading1 />
    </div>
  );
}

function Container141() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[24px] py-[20px] relative w-full">
        <Container142 />
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="bg-[#f1f3f4] flex-[227_0_0] h-[38px] min-h-px min-w-px relative rounded-[12px]" data-name="Button">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-end px-[12px] relative size-full">
          <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[13px] not-italic relative shrink-0 text-[#1d1d1f] text-[13px] text-right tracking-[-0.0762px] whitespace-nowrap" dir="auto">
            בחירת רכב
          </p>
        </div>
      </div>
    </div>
  );
}

function Icon23() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
        <g id="Icon">
          <path d={svgPaths.p8b6bf80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p3cd49800} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4.875 9.20833H8.125" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p381c5300} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Button9() {
  return (
    <div className="bg-[#1250ff] relative rounded-[33554400px] shadow-[0px_0px_0px_0px_rgba(2,169,92,0.12)] shrink-0 size-[28px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[5.5px] relative size-full">
        <Icon23 />
      </div>
    </div>
  );
}

function Container147() {
  return <div className="bg-[#e5e5ea] flex-[17_0_0] min-h-px min-w-px rounded-[33554400px] w-[2px]" data-name="Container" />;
}

function Container146() {
  return (
    <div className="h-[50px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[5px] relative size-full">
        <Button9 />
        <Container147 />
      </div>
    </div>
  );
}

function Container145() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-start relative w-full">
        <Button8 />
        <Container146 />
      </div>
    </div>
  );
}

function Button10() {
  return (
    <div className="flex-[227_0_0] min-h-px min-w-px relative" data-name="Button">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-end px-[12px] py-[7px] relative w-full">
          <p className="font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[13px] not-italic relative shrink-0 text-[#c7c7cc] text-[13px] text-right tracking-[-0.0762px] whitespace-nowrap" dir="auto">
            פרטים בסיסיים
          </p>
        </div>
      </div>
    </div>
  );
}

function Icon24() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
        <g id="Icon">
          <path d={svgPaths.p2d2c4280} id="Vector" stroke="var(--stroke-0, #C7C7CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.975" />
          <path d={svgPaths.p27d6f100} id="Vector_2" stroke="var(--stroke-0, #C7C7CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.975" />
        </g>
      </svg>
    </div>
  );
}

function Button11() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[28px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[7.5px] py-[2px] relative size-full">
        <Icon24 />
      </div>
    </div>
  );
}

function Container150() {
  return <div className="bg-[#e5e5ea] flex-[17_0_0] min-h-px min-w-px rounded-[33554400px] w-[2px]" data-name="Container" />;
}

function Container149() {
  return (
    <div className="h-[45px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Button11 />
        <Container150 />
      </div>
    </div>
  );
}

function Container148() {
  return (
    <div className="h-[45px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-start relative size-full">
        <Button10 />
        <Container149 />
      </div>
    </div>
  );
}

function Button12() {
  return (
    <div className="flex-[227_0_0] min-h-px min-w-px relative" data-name="Button">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-end px-[12px] py-[7px] relative w-full">
          <p className="font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[13px] not-italic relative shrink-0 text-[#c7c7cc] text-[13px] text-right tracking-[-0.0762px] whitespace-nowrap" dir="auto">
            השלמת פרטים
          </p>
        </div>
      </div>
    </div>
  );
}

function Icon25() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
        <g id="Icon">
          <path d={svgPaths.p18e50372} id="Vector" stroke="var(--stroke-0, #C7C7CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.975" />
          <path d={svgPaths.p2daee200} id="Vector_2" stroke="var(--stroke-0, #C7C7CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.975" />
          <path d="M6.5 5.95833H8.66667" id="Vector_3" stroke="var(--stroke-0, #C7C7CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.975" />
          <path d="M6.5 8.66667H8.66667" id="Vector_4" stroke="var(--stroke-0, #C7C7CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.975" />
          <path d="M4.33333 5.95833H4.33875" id="Vector_5" stroke="var(--stroke-0, #C7C7CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.975" />
          <path d="M4.33333 8.66667H4.33875" id="Vector_6" stroke="var(--stroke-0, #C7C7CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.975" />
        </g>
      </svg>
    </div>
  );
}

function Button13() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[28px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[7.5px] py-[2px] relative size-full">
        <Icon25 />
      </div>
    </div>
  );
}

function Container153() {
  return <div className="bg-[#e5e5ea] flex-[17_0_0] min-h-px min-w-px rounded-[33554400px] w-[2px]" data-name="Container" />;
}

function Container152() {
  return (
    <div className="h-[45px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Button13 />
        <Container153 />
      </div>
    </div>
  );
}

function Container151() {
  return (
    <div className="h-[45px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-start relative size-full">
        <Button12 />
        <Container152 />
      </div>
    </div>
  );
}

function Button14() {
  return (
    <div className="flex-[227_0_0] min-h-px min-w-px relative" data-name="Button">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-end px-[12px] py-[7px] relative w-full">
          <p className="font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[13px] not-italic relative shrink-0 text-[#c7c7cc] text-[13px] text-right tracking-[-0.0762px] whitespace-nowrap" dir="auto">
            בחירת מסלול
          </p>
        </div>
      </div>
    </div>
  );
}

function Icon26() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
        <g id="Icon">
          <path d={svgPaths.p16fdc6c0} id="Vector" stroke="var(--stroke-0, #C7C7CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.975" />
          <path d={svgPaths.p18468f80} id="Vector_2" stroke="var(--stroke-0, #C7C7CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.975" />
          <path d="M3.79167 11.375H9.20833" id="Vector_3" stroke="var(--stroke-0, #C7C7CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.975" />
          <path d="M6.5 1.625V11.375" id="Vector_4" stroke="var(--stroke-0, #C7C7CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.975" />
          <path d={svgPaths.p29366d00} id="Vector_5" stroke="var(--stroke-0, #C7C7CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.975" />
        </g>
      </svg>
    </div>
  );
}

function Button15() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[28px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[7.5px] py-[2px] relative size-full">
        <Icon26 />
      </div>
    </div>
  );
}

function Container156() {
  return <div className="bg-[#e5e5ea] flex-[17_0_0] min-h-px min-w-px rounded-[33554400px] w-[2px]" data-name="Container" />;
}

function Container155() {
  return (
    <div className="h-[45px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Button15 />
        <Container156 />
      </div>
    </div>
  );
}

function Container154() {
  return (
    <div className="h-[45px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-start relative size-full">
        <Button14 />
        <Container155 />
      </div>
    </div>
  );
}

function Button16() {
  return (
    <div className="flex-[227_0_0] min-h-px min-w-px relative" data-name="Button">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-end px-[12px] py-[7px] relative w-full">
          <p className="font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[13px] not-italic relative shrink-0 text-[#c7c7cc] text-[13px] text-right tracking-[-0.0762px] whitespace-nowrap" dir="auto">
            מסמכים וחתימה
          </p>
        </div>
      </div>
    </div>
  );
}

function Icon27() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
        <g id="Icon">
          <path d={svgPaths.p2a6a1c00} id="Vector" stroke="var(--stroke-0, #C7C7CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.975" />
          <path d={svgPaths.p238db870} id="Vector_2" stroke="var(--stroke-0, #C7C7CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.975" />
          <path d="M5.41667 4.875H4.33333" id="Vector_3" stroke="var(--stroke-0, #C7C7CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.975" />
          <path d="M8.66667 7.04167H4.33333" id="Vector_4" stroke="var(--stroke-0, #C7C7CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.975" />
          <path d="M8.66667 9.20833H4.33333" id="Vector_5" stroke="var(--stroke-0, #C7C7CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.975" />
        </g>
      </svg>
    </div>
  );
}

function Button17() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[28px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[7.5px] py-[2px] relative size-full">
        <Icon27 />
      </div>
    </div>
  );
}

function Container158() {
  return (
    <div className="h-[45px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Button17 />
      </div>
    </div>
  );
}

function Container157() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-start relative size-full">
        <Button16 />
        <Container158 />
      </div>
    </div>
  );
}

function Container144() {
  return (
    <div className="content-stretch flex flex-col h-[225px] items-start relative shrink-0 w-full" data-name="Container">
      <Container145 />
      <Container148 />
      <Container151 />
      <Container154 />
      <Container157 />
    </div>
  );
}

function Container143() {
  return (
    <div className="flex-[934.5_0_0] min-h-px min-w-px relative w-full" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[16px] px-[16px] relative size-full">
          <Container144 />
        </div>
      </div>
    </div>
  );
}

function LoanSidebar5() {
  return (
    <div className="bg-white content-stretch flex flex-col h-[993px] items-start overflow-clip relative shrink-0 w-full" data-name="LoanSidebar">
      <Container141 />
      <Container143 />
    </div>
  );
}

function LoanCreationPage() {
  return (
    <div className="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full" data-name="LoanCreationPage">
      <Sidebar />
      <MainContent1 />
      <div className="bg-white content-stretch flex flex-col h-[993px] items-start pl-px relative shadow-[2px_0px_12px_0px_rgba(0,0,0,0.02)] shrink-0 w-[241px]" data-name="Sidebar">
        <LoanSidebar5 />
      </div>
    </div>
  );
}

function MainContent() {
  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col items-end min-h-px min-w-px overflow-clip relative" data-name="Main Content">
      <LoanCreationPage />
    </div>
  );
}

function Container() {
  return (
    <div className="flex-[1947_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
        <MainContent />
      </div>
    </div>
  );
}

function AppLayout() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[1509px]" data-name="AppLayout">
      <Container />
    </div>
  );
}

function Icon28() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_496_3414)" id="Icon">
          <path d={svgPaths.p24941500} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M16.6667 2.5V5.83333" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M18.3333 4.16667H15" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M3.33333 14.1667V15.8333" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M4.16667 15H2.5" id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
        <defs>
          <clipPath id="clip0_496_3414">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button18() {
  return (
    <div className="bg-[#9d2ded] flex-[1_0_0] min-h-px min-w-px relative rounded-[33554400px] shadow-[0px_25px_50px_0px_rgba(0,0,0,0.25)] w-[52px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[16px] relative size-full">
        <Icon28 />
      </div>
    </div>
  );
}

function FloatingAiAssistant() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[18px] size-[52px] top-[919px]" data-name="FloatingAiAssistant">
      <Button18 />
    </div>
  );
}

export default function CarLoanManagementPrototype() {
  return (
    <div className="bg-white content-stretch flex gap-[10px] items-center relative size-full" data-name="Car Loan Management Prototype">
      <AppLayout />
      <FloatingAiAssistant />
    </div>
  );
}