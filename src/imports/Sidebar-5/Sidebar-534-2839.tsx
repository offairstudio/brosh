import svgPaths from "./svg-82f3ohv3k2";
import imgContainer from "./7c023a6ea82749b5bc6bbe45714bbe1fba2ad252.png";
import imgImage from "./51c371c1edbcaedebe7320b4545b73d77c847af4.png";

function Icon() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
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
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[2px] items-center relative size-full">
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
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <Button />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex h-[25.5px] items-center relative shrink-0 w-full" data-name="Container">
      <Frame />
    </div>
  );
}

function Container() {
  return (
    <div className="relative shrink-0 w-[299px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[20px] relative size-full">
        <Container1 />
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="h-[24px] relative shrink-0 w-[25px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 24">
        <g id="Icon">
          <path d={svgPaths.p2946de00} id="Vector" stroke="var(--stroke-0, #292524)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p15a616f0} id="Vector_2" stroke="var(--stroke-0, #292524)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Container5() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[48px]" data-name="Container">
      <div aria-hidden="true" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 pointer-events-none rounded-[33554400px]">
        <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid max-w-none object-cover rounded-[33554400px] size-full" src={imgContainer} />
        <div className="absolute bg-[#f5f5f7] bg-clip-padding border-0 border-[transparent] border-solid inset-0 rounded-[33554400px]" />
      </div>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[9px] relative size-full">
        <Icon1 />
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" data-name="Container">
      <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#292524] text-[14px] tracking-[-0.1504px] whitespace-nowrap" dir="auto">
        ישראל ישראלי
      </p>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Container">
      <p className="font-['Menlo:Regular',sans-serif] leading-[16.5px] not-italic relative shrink-0 text-[#78716c] text-[11px] whitespace-nowrap">012345678</p>
    </div>
  );
}

function Container6() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2px] items-center relative size-full">
        <Container7 />
        <Container8 />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-center justify-center relative shrink-0 w-[233px]" data-name="Container">
      <Container5 />
      <Container6 />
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

function Container13() {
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
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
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
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#454545] text-[10px] tracking-[0.1172px] whitespace-nowrap" dir="auto">
          2,500 ק״מ
        </p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex gap-[6px] h-[30px] items-center justify-end relative shrink-0" data-name="Container">
      <Text />
      <Text1 />
      <Text2 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col h-[51.5px] items-end justify-center relative shrink-0" data-name="Container">
      <Container13 />
      <Container14 />
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col gap-[3px] items-center justify-center relative shrink-0" data-name="Container">
      <CarBrandLogo />
      <Container12 />
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Container">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[20px] text-black text-center tracking-[-0.1504px] whitespace-nowrap">₪189,000</p>
    </div>
  );
}

function Container10() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[12px] relative size-full">
          <Container11 />
          <Container15 />
        </div>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#353535] text-[10px] tracking-[0.1172px] whitespace-nowrap" dir="auto">
        תקופה
      </p>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[19.5px] not-italic relative shrink-0 text-[#292524] text-[13px] tracking-[-0.0762px] whitespace-nowrap" dir="auto">
        60 חוד׳
      </p>
    </div>
  );
}

function Container17() {
  return (
    <div className="bg-[#f5f5f7] col-1 justify-self-stretch relative rounded-[8px] row-1 self-start shrink-0" data-name="Container">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[12px] py-[8px] relative size-full">
          <Container18 />
          <Container19 />
        </div>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#353535] text-[10px] tracking-[0.1172px] whitespace-nowrap" dir="auto">
        הלוואה
      </p>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] not-italic relative shrink-0 text-[#292524] text-[13px] tracking-[-0.0762px] whitespace-nowrap">₪189,000</p>
    </div>
  );
}

function Container20() {
  return (
    <div className="bg-[#f5f5f7] col-2 justify-self-stretch relative rounded-[8px] row-1 self-start shrink-0" data-name="Container">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[12px] py-[8px] relative size-full">
          <Container21 />
          <Container22 />
        </div>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[15px] not-italic relative shrink-0 text-[#353535] text-[10px] tracking-[0.1172px] whitespace-nowrap" dir="auto">
        החזר חודשי
      </p>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] not-italic relative shrink-0 text-[#292524] text-[13px] tracking-[-0.0762px] whitespace-nowrap">₪3,654</p>
    </div>
  );
}

function Container23() {
  return (
    <div className="bg-[#f5f5f7] col-[1/span_2] justify-self-stretch relative rounded-[8px] row-2 self-start shrink-0" data-name="Container">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[12px] py-[8px] relative size-full">
          <Container24 />
          <Container25 />
        </div>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="gap-x-[12px] gap-y-[12px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] relative shrink-0 w-full" data-name="Container">
      <Container17 />
      <Container20 />
      <Container23 />
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start pt-[13px] px-[16px] relative shrink-0 w-[265px]" data-name="Container">
      <Container10 />
      <Container16 />
    </div>
  );
}

function Container29() {
  return <div className="bg-[#009768] h-[5px] rounded-[33554400px] shrink-0 w-[36px]" data-name="Container" />;
}

function Container28() {
  return (
    <div className="bg-[#e5e5ea] flex-[1_0_0] h-[5px] min-h-px min-w-px relative rounded-[33554400px]" data-name="Container">
      <div className="flex flex-col items-end justify-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end justify-center pl-[33.609px] relative size-full">
          <Container29 />
        </div>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="flex-[1_0_0] h-[15px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container28 />
        <p className="font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[15px] not-italic relative shrink-0 text-[10px] text-black tracking-[0.1172px] whitespace-nowrap" dir="auto">
          סיכון נמוך
        </p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex items-center justify-between px-[16px] py-[12px] relative shrink-0 w-[265px]" data-name="Container">
      <Container27 />
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[16.5px] not-italic relative shrink-0 text-[11px] text-black tracking-[0.0645px] whitespace-nowrap" dir="auto">
        אחוז מימון 100% | קרוב לתקרת מדיניות
      </p>
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-col items-start px-[16px] py-[12px] relative shrink-0 w-[265px]" data-name="Container">
      <Container31 />
    </div>
  );
}

function Container3() {
  return (
    <div className="bg-[rgba(255,255,255,0.8)] content-stretch flex flex-col items-center p-[12px] relative rounded-[16px] shrink-0 w-[267px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Container4 />
      <Container9 />
      <Container26 />
      <Container30 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0">
      <Container3 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative size-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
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
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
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

function Container34() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[10px] shrink-0 size-[26px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[6px] relative size-full">
        <Icon3 />
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="h-[26px] relative shrink-0 w-[96.016px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center relative size-full">
        <LoanSidebar1 />
        <Text3 />
        <Container34 />
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="h-[54px] relative shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e8e8ed] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[17px] py-px relative size-full">
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-180">
              <Icon2 />
            </div>
          </div>
          <Container33 />
        </div>
      </div>
    </div>
  );
}

function DetailRow() {
  return (
    <div className="col-1 content-stretch flex flex-col items-end relative row-1 self-start shrink-0 w-[114.5px]" data-name="DetailRow">
      <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[18px] relative shrink-0 text-[#8e8e93] text-[12px]" dir="auto">
        רישוי
      </p>
      <p className="font-['Menlo:Regular',sans-serif] leading-[16.5px] relative shrink-0 text-[#1d1d1f] text-[11px] text-right">234-56-789</p>
    </div>
  );
}

function DetailRow1() {
  return (
    <div className="col-2 content-stretch flex flex-col font-normal items-end leading-[18px] relative row-1 self-start shrink-0 text-[12px] w-[114.5px]" data-name="DetailRow">
      <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] relative shrink-0 text-[#8e8e93]" dir="auto">
        שנתון
      </p>
      <p className="font-['Inter:Regular',sans-serif] relative shrink-0 text-[#1d1d1f] text-right">2024</p>
    </div>
  );
}

function DetailRow2() {
  return (
    <div className="col-1 content-stretch flex flex-col font-normal items-end leading-[18px] relative row-2 self-start shrink-0 text-[12px] w-[114.5px]" data-name="DetailRow">
      <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] relative shrink-0 text-[#8e8e93]" dir="auto">
        גיר
      </p>
      <p className="font-['Inter:Regular',sans-serif] relative shrink-0 text-[#1d1d1f] text-right">Auto</p>
    </div>
  );
}

function DetailRow3() {
  return (
    <div className="col-2 content-stretch flex flex-col font-normal items-end leading-[18px] relative row-2 self-start shrink-0 text-[12px] w-[114.5px]" data-name="DetailRow">
      <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] relative shrink-0 text-[#8e8e93]" dir="auto">
        ק״מ
      </p>
      <p className="font-['Inter:Regular',sans-serif] relative shrink-0 text-[#1d1d1f] text-right">2,500</p>
    </div>
  );
}

function DetailRow4() {
  return (
    <div className="col-1 content-stretch flex flex-col font-normal items-end leading-[18px] relative row-3 self-start shrink-0 text-[12px] w-[114.5px]" data-name="DetailRow">
      <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] relative shrink-0 text-[#8e8e93]" dir="auto">
        סוג
      </p>
      <p className="font-['Inter:Regular',sans-serif] relative shrink-0 text-[#1d1d1f] text-right">private</p>
    </div>
  );
}

function DetailRow5() {
  return (
    <div className="col-2 content-stretch flex flex-col font-normal items-end leading-[18px] relative row-3 self-start shrink-0 text-[12px] w-[114.5px]" data-name="DetailRow">
      <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] relative shrink-0 text-[#8e8e93]" dir="auto">
        יד
      </p>
      <p className="font-['Inter:Regular',sans-serif] relative shrink-0 text-[#1d1d1f] text-right">1</p>
    </div>
  );
}

function DetailRow6() {
  return (
    <div className="col-2 content-stretch flex flex-col font-normal items-end leading-[18px] relative row-4 self-start shrink-0 text-[12px] w-[114.5px]" data-name="DetailRow">
      <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] relative shrink-0 text-[#8e8e93]" dir="auto">
        בעלות
      </p>
      <p className="font-['Inter:Regular',sans-serif] relative shrink-0 text-[#1d1d1f] text-right">private</p>
    </div>
  );
}

function LoanSidebar2() {
  return (
    <div className="bg-[rgba(255,255,255,0)] gap-x-[12px] gap-y-[8px] grid-cols-[repeat(2,fit-content(100%))] grid-rows-[repeat(4,fit-content(100%))] inline-grid not-italic py-[12px] relative shrink-0 whitespace-nowrap" data-name="LoanSidebar">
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
    <div className="bg-[rgba(255,255,255,0.8)] relative rounded-[16px] shrink-0 w-full" data-name="CollapsibleSection">
      <div className="content-stretch flex flex-col gap-[2px] items-center overflow-clip relative rounded-[inherit] size-full">
        <Button1 />
        <LoanSidebar2 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative size-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d="M3.5 5.25L7 8.75L10.5 5.25" id="Vector" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text4() {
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
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p35b13500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p32025800} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Container36() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[10px] shrink-0 size-[26px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[6px] relative size-full">
        <Icon5 />
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="h-[26px] relative shrink-0 w-[99.375px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center relative size-full">
        <Text4 />
        <Container36 />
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
      <Container35 />
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[18px] relative shrink-0 w-[54.844px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[55px] not-italic text-[#1d1d1f] text-[12px] text-right top-0 whitespace-nowrap">₪189,000</p>
      </div>
    </div>
  );
}

function Text6() {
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
      <Text5 />
      <Text6 />
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[18px] relative shrink-0 w-[54.844px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[55px] not-italic text-[#1d1d1f] text-[12px] text-right top-0 whitespace-nowrap">₪189,000</p>
      </div>
    </div>
  );
}

function Text8() {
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
      <Text7 />
      <Text8 />
    </div>
  );
}

function Text9() {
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

function Text10() {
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
      <Text9 />
      <Text10 />
    </div>
  );
}

function Text11() {
  return (
    <div className="h-[18px] relative shrink-0 w-[41.672px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[42px] not-italic text-[#1d1d1f] text-[12px] text-right top-0 whitespace-nowrap">₪3,654</p>
      </div>
    </div>
  );
}

function Text12() {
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
      <Text11 />
      <Text12 />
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
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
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

function Text13() {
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
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p100e7280} id="Vector" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p38a00300} id="Vector_2" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Container38() {
  return (
    <div className="bg-[#f0f0f2] relative rounded-[10px] shrink-0 size-[26px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[6px] relative size-full">
        <Icon7 />
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="h-[26px] relative shrink-0 w-[122.391px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center relative size-full">
        <LoanSidebar4 />
        <Text13 />
        <Container38 />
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
          <Container37 />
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

function Container32() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[412px] items-end relative shrink-0 w-full" data-name="Container">
      <CollapsibleSection />
      <CollapsibleSection1 />
      <CollapsibleSection2 />
    </div>
  );
}

function Container2() {
  return (
    <div className="flex-[934.5_0_0] min-h-px min-w-px relative w-[299px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-end px-[16px] relative size-full">
        <Frame1 />
        <Container32 />
      </div>
    </div>
  );
}

function LoanSidebar() {
  return (
    <div className="bg-white content-stretch flex flex-col h-[993px] items-start relative shrink-0 w-full" data-name="LoanSidebar">
      <Container />
      <Container2 />
    </div>
  );
}

export default function Sidebar() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="Sidebar">
      <LoanSidebar />
    </div>
  );
}