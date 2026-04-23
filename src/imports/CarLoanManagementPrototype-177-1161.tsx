import svgPaths from "./svg-g1a2pejz08";
import imgFrame26 from "figma:asset/3d16d18c7b4cc191e0ea062e8bb27b5c7db9aec0.png";

function Section() {
  return <div className="h-0 shrink-0 w-full" data-name="Section" />;
}

function Frame() {
  return (
    <div className="absolute h-[266px] left-0 top-0 w-[2190px]">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFrame26} />
    </div>
  );
}

function Heading() {
  return (
    <div className="absolute h-[42px] left-0 top-[40px] w-[2190px]" data-name="Heading 1">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold','Arimo:Bold',sans-serif] font-bold leading-[42px] left-[1095.16px] not-italic text-[#1d1d1f] text-[28px] text-center top-0 tracking-[0.3828px]" dir="auto">
        שלום, אבי 👋
      </p>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-white h-[37.5px] relative rounded-[33554400px] shrink-0 w-[80.531px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[0] left-[40px] not-italic text-[#1d1d1f] text-[0px] text-center top-[9px] tracking-[-0.0762px]" dir="auto">
          <span className="leading-[19.5px] text-[13px]">לטיפול</span>
          <span className="leading-[16.5px] text-[#86868b] text-[11px] tracking-[0.0645px]">4</span>
        </p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-white h-[37.5px] relative rounded-[33554400px] shrink-0 w-[120.344px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[0] left-[60px] not-italic text-[#1d1d1f] text-[0px] text-center top-[9px] tracking-[-0.0762px]" dir="auto">
          <span className="leading-[19.5px] text-[13px]">בקשות פעילות</span>
          <span className="leading-[16.5px] text-[#86868b] text-[11px] tracking-[0.0645px]">4</span>
        </p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#1d1d1f] h-[37.5px] relative rounded-[33554400px] shrink-0 w-[67.094px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#1d1d1f] border-solid inset-0 pointer-events-none rounded-[33554400px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[0] left-[34.5px] not-italic text-[0px] text-center text-white top-[9px] tracking-[-0.0762px]" dir="auto">
          <span className="leading-[19.5px] text-[13px]">הכל</span>
          <span className="leading-[16.5px] text-[11px] text-[rgba(255,255,255,0.7)] tracking-[0.0645px]">6</span>
        </p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[37.5px] items-center justify-center left-0 top-[102px] w-[2190px]" data-name="Container">
      <Button />
      <Button1 />
      <Button2 />
    </div>
  );
}

function TextInput() {
  return (
    <div className="absolute bg-white h-[47px] left-0 rounded-[16px] top-0 w-[624px]" data-name="Text Input">
      <div className="content-stretch flex items-center overflow-clip pl-[40px] pr-[44px] py-[12px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#c7c7cc] text-[14px] tracking-[-0.1504px]" dir="auto">
          חיפוש לפי שם לקוח, ת.ז, רכב...
        </p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[590px] size-[18px] top-[14.5px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Icon">
          <path d={svgPaths.p126da180} id="Vector" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M15.75 15.75L12.525 12.525" id="Vector_2" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute h-[47px] left-[783px] top-[159.5px] w-[624px]" data-name="Container">
      <TextInput />
      <Icon />
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute h-[230.5px] left-0 top-0 w-[2190px]" data-name="Container">
      <Heading />
      <Container4 />
      <Container5 />
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[89.78px] size-[15px] top-[10.25px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
        <g id="Icon">
          <path d="M3.125 7.5H11.875" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M7.5 3.125V11.875" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[#0071e3] h-[35.5px] relative rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)] shrink-0 w-[120.781px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon1 />
        <p className="-translate-x-1/2 absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[49px] not-italic text-[13px] text-center text-white top-[8px] tracking-[-0.0762px]" dir="auto">
          בקשה חדשה
        </p>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Heading 2">
      <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[24px] left-0 not-italic text-[#1d1d1f] text-[16px] top-0 tracking-[-0.3125px]" dir="auto">
        בקשות מימון
      </p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[16.5px] left-[42.48px] not-italic text-[#86868b] text-[11px] top-0 tracking-[0.0645px]" dir="auto">{`6 בקשות `}</p>
    </div>
  );
}

function Container10() {
  return (
    <div className="flex-[1_0_0] h-[40.5px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Heading1 />
        <Paragraph />
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p270c3400} id="Vector" stroke="var(--stroke-0, #1D1D1F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p90de340} id="Vector_2" stroke="var(--stroke-0, #1D1D1F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6 11.3333H10" id="Vector_3" stroke="var(--stroke-0, #1D1D1F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p38e3c580} id="Vector_4" stroke="var(--stroke-0, #1D1D1F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container11() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[14px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon2 />
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="h-[40.5px] relative shrink-0 w-[124.156px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center relative size-full">
        <Container10 />
        <Container11 />
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="h-[60.5px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Button3 />
          <Container9 />
        </div>
      </div>
    </div>
  );
}

function HeaderCell() {
  return (
    <div className="absolute h-[37.5px] left-[895.67px] top-0 w-[206.328px]" data-name="Header Cell">
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-[186.78px] not-italic text-[#86868b] text-[11px] text-right top-[10.5px] tracking-[0.3395px] uppercase" dir="auto">
        לקוח
      </p>
    </div>
  );
}

function HeaderCell1() {
  return (
    <div className="absolute h-[37.5px] left-[686.86px] top-0 w-[208.813px]" data-name="Header Cell">
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-[189.34px] not-italic text-[#86868b] text-[11px] text-right top-[10.5px] tracking-[0.3395px] uppercase" dir="auto">
        רכב
      </p>
    </div>
  );
}

function HeaderCell2() {
  return (
    <div className="absolute h-[37.5px] left-[540.89px] top-0 w-[145.969px]" data-name="Header Cell">
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-[126.17px] not-italic text-[#86868b] text-[11px] text-right top-[10.5px] tracking-[0.3395px] uppercase" dir="auto">
        סכום
      </p>
    </div>
  );
}

function HeaderCell3() {
  return (
    <div className="absolute h-[37.5px] left-[406.09px] top-0 w-[134.797px]" data-name="Header Cell">
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-[115.13px] not-italic text-[#86868b] text-[11px] text-right top-[10.5px] tracking-[0.3395px] uppercase" dir="auto">
        מממנים
      </p>
    </div>
  );
}

function HeaderCell4() {
  return (
    <div className="absolute h-[37.5px] left-[212.28px] top-0 w-[193.813px]" data-name="Header Cell">
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-[174.11px] not-italic text-[#86868b] text-[11px] text-right top-[10.5px] tracking-[0.3395px] uppercase" dir="auto">
        סטטוס
      </p>
    </div>
  );
}

function HeaderCell5() {
  return (
    <div className="absolute h-[37.5px] left-[68px] top-0 w-[144.281px]" data-name="Header Cell">
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-[124.72px] not-italic text-[#86868b] text-[11px] text-right top-[10.5px] tracking-[0.3395px] uppercase" dir="auto">
        תאריך
      </p>
    </div>
  );
}

function HeaderCell6() {
  return <div className="absolute h-[37.5px] left-0 top-0 w-[68px]" data-name="Header Cell" />;
}

function TableRow() {
  return (
    <div className="absolute h-[37.5px] left-0 top-[-1px] w-[1102px]" data-name="Table Row">
      <HeaderCell />
      <HeaderCell1 />
      <HeaderCell2 />
      <HeaderCell3 />
      <HeaderCell4 />
      <HeaderCell5 />
      <HeaderCell6 />
    </div>
  );
}

function TableHeader() {
  return (
    <div className="absolute bg-[#fafafa] border-[#f0f0f0] border-b border-solid border-t h-[37.5px] left-0 top-[0.5px] w-[1102px]" data-name="Table Header">
      <TableRow />
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[72px] not-italic text-[#1d1d1f] text-[13px] text-right top-0 tracking-[-0.0762px]" dir="auto">
        ישראל ישראלי
      </p>
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[15px] left-[71.84px] not-italic text-[#86868b] text-[10px] text-right top-0 tracking-[0.1172px]">012345678</p>
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[34.5px] relative shrink-0 w-[71.063px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container14 />
        <Container15 />
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="bg-gradient-to-b from-[#e5e5ea] relative rounded-[33554400px] shrink-0 size-[32px] to-[#d2d2d7]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#6e6e73] text-[12px] text-right" dir="auto">
          י
        </p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute content-stretch flex gap-[10px] h-[34.5px] items-center left-[20px] pl-[53.266px] top-[14.5px] w-[166.328px]" data-name="Container">
      <Container13 />
      <Container16 />
    </div>
  );
}

function TableCell() {
  return (
    <div className="absolute h-[63.5px] left-[895.67px] top-0 w-[206.328px]" data-name="Table Cell">
      <Container12 />
    </div>
  );
}

function TableCell1() {
  return (
    <div className="absolute h-[63.5px] left-[686.86px] top-0 w-[208.813px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[189.55px] not-italic text-[#1d1d1f] text-[13px] text-right top-[22px] tracking-[-0.0762px]" dir="auto">
        טויוטה קורולה 2023
      </p>
    </div>
  );
}

function Container17() {
  return (
    <div className="absolute h-[19.5px] left-[20px] top-[22px] w-[105.969px]" data-name="Container">
      <p className="-translate-x-full absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] left-[106px] not-italic text-[#1d1d1f] text-[13px] text-right top-0 tracking-[-0.0762px]">₪85,000</p>
    </div>
  );
}

function TableCell2() {
  return (
    <div className="absolute h-[63.5px] left-[540.89px] top-0 w-[145.969px]" data-name="Table Cell">
      <Container17 />
    </div>
  );
}

function Container19() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[2px] relative size-full">
        <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[13.5px] not-italic relative shrink-0 text-[#86868b] text-[9px] text-right tracking-[0.167px]" dir="auto">
          פ
        </p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[2px] relative size-full">
        <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[13.5px] not-italic relative shrink-0 text-[#86868b] text-[9px] text-right tracking-[0.167px]" dir="auto">
          מ
        </p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute content-stretch flex h-[24px] items-start left-[20px] pl-[52.797px] top-[19.75px] w-[94.797px]" data-name="Container">
      <Container19 />
      <Container20 />
    </div>
  );
}

function TableCell3() {
  return (
    <div className="absolute h-[63.5px] left-[406.09px] top-0 w-[134.797px]" data-name="Table Cell">
      <Container18 />
    </div>
  );
}

function Text1() {
  return <div className="absolute bg-[#0071e3] left-[87.78px] rounded-[33554400px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function Text() {
  return (
    <div className="absolute bg-[#e8f4fd] h-[24.5px] left-[70.03px] rounded-[33554400px] top-[19.5px] w-[103.781px]" data-name="Text">
      <Text1 />
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-[82px] not-italic text-[#0071e3] text-[11px] text-right top-[4px] tracking-[0.0645px]" dir="auto">
        בבדיקה ראשונית
      </p>
    </div>
  );
}

function TableCell4() {
  return (
    <div className="absolute h-[63.5px] left-[212.28px] top-0 w-[193.813px]" data-name="Table Cell">
      <Text />
    </div>
  );
}

function TableCell5() {
  return (
    <div className="absolute h-[63.5px] left-[68px] top-0 w-[144.281px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[124.39px] not-italic text-[#86868b] text-[12px] text-right top-[22.75px]">13/02/2026</p>
    </div>
  );
}

function TableCell6() {
  return <div className="absolute h-[63.5px] left-0 top-0 w-[68px]" data-name="Table Cell" />;
}

function TableRow1() {
  return (
    <div className="absolute border-[#f5f5f7] border-b border-solid h-[63.5px] left-0 top-0 w-[1102px]" data-name="Table Row">
      <TableCell />
      <TableCell1 />
      <TableCell2 />
      <TableCell3 />
      <TableCell4 />
      <TableCell5 />
      <TableCell6 />
    </div>
  );
}

function Container23() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[56.97px] not-italic text-[#1d1d1f] text-[13px] text-right top-0 tracking-[-0.0762px]" dir="auto">
        שרה כהן
      </p>
    </div>
  );
}

function Container24() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[15px] left-[57px] not-italic text-[#86868b] text-[10px] text-right top-0 tracking-[0.1172px]">023456789</p>
    </div>
  );
}

function Container22() {
  return (
    <div className="h-[34.5px] relative shrink-0 w-[56.953px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container23 />
        <Container24 />
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="bg-gradient-to-b from-[#e5e5ea] relative rounded-[33554400px] shrink-0 size-[32px] to-[#d2d2d7]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#6e6e73] text-[12px] text-right" dir="auto">
          ש
        </p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="absolute content-stretch flex gap-[10px] h-[34.5px] items-center left-[20px] pl-[67.375px] top-[15.5px] w-[166.328px]" data-name="Container">
      <Container22 />
      <Container25 />
    </div>
  );
}

function TableCell7() {
  return (
    <div className="absolute h-[65.5px] left-[895.67px] top-0 w-[206.328px]" data-name="Table Cell">
      <Container21 />
    </div>
  );
}

function TableCell8() {
  return (
    <div className="absolute h-[65.5px] left-[686.86px] top-0 w-[208.813px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[189.34px] not-italic text-[#1d1d1f] text-[13px] text-right top-[23px] tracking-[-0.0762px]" dir="auto">
        קיה פיקנטו 2021
      </p>
    </div>
  );
}

function Container26() {
  return (
    <div className="absolute h-[19.5px] left-[20px] top-[14.5px] w-[105.969px]" data-name="Container">
      <p className="-translate-x-full absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] left-[106.05px] not-italic text-[#1d1d1f] text-[13px] text-right top-0 tracking-[-0.0762px]">₪45,000</p>
    </div>
  );
}

function Icon3() {
  return (
    <div className="absolute left-[95.97px] size-[10px] top-[2.5px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g clipPath="url(#clip0_177_1291)" id="Icon">
          <path d={svgPaths.p145415f0} id="Vector" stroke="var(--stroke-0, #E17100)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.833333" />
          <path d="M5 3.75V5.41667" id="Vector_2" stroke="var(--stroke-0, #E17100)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.833333" />
          <path d="M5 7.08333H5.00417" id="Vector_3" stroke="var(--stroke-0, #E17100)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.833333" />
        </g>
        <defs>
          <clipPath id="clip0_177_1291">
            <rect fill="white" height="10" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container27() {
  return (
    <div className="absolute h-[15px] left-[20px] top-[36px] w-[105.969px]" data-name="Container">
      <Icon3 />
      <p className="-translate-x-full absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[15px] left-[92.69px] not-italic text-[#e17100] text-[10px] text-right top-0 tracking-[0.1172px]" dir="auto">
        פער ₪7,000
      </p>
    </div>
  );
}

function TableCell9() {
  return (
    <div className="absolute h-[65.5px] left-[540.89px] top-0 w-[145.969px]" data-name="Table Cell">
      <Container26 />
      <Container27 />
    </div>
  );
}

function Container29() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[2px] relative size-full">
        <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[13.5px] not-italic relative shrink-0 text-[#86868b] text-[9px] text-right tracking-[0.167px]" dir="auto">
          כ
        </p>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[2px] relative size-full">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[13.5px] not-italic relative shrink-0 text-[#86868b] text-[9px] text-right tracking-[0.167px]">m</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="absolute content-stretch flex h-[24px] items-start left-[20px] pl-[52.797px] top-[20.75px] w-[94.797px]" data-name="Container">
      <Container29 />
      <Container30 />
    </div>
  );
}

function TableCell10() {
  return (
    <div className="absolute h-[65.5px] left-[406.09px] top-0 w-[134.797px]" data-name="Table Cell">
      <Container28 />
    </div>
  );
}

function Text3() {
  return <div className="absolute bg-[#00bc7d] left-[81.69px] rounded-[33554400px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function Text2() {
  return (
    <div className="absolute bg-[#ecfdf5] h-[24.5px] left-[76.13px] rounded-[33554400px] top-[20.5px] w-[97.688px]" data-name="Text">
      <Text3 />
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-[76px] not-italic text-[#007a55] text-[11px] text-right top-[4px] tracking-[0.0645px]" dir="auto">
        מאושר עקרונית
      </p>
    </div>
  );
}

function TableCell11() {
  return (
    <div className="absolute h-[65.5px] left-[212.28px] top-0 w-[193.813px]" data-name="Table Cell">
      <Text2 />
    </div>
  );
}

function TableCell12() {
  return (
    <div className="absolute h-[65.5px] left-[68px] top-0 w-[144.281px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[124.67px] not-italic text-[#86868b] text-[12px] text-right top-[23.75px]">12/02/2026</p>
    </div>
  );
}

function TableCell13() {
  return <div className="absolute h-[65.5px] left-0 top-0 w-[68px]" data-name="Table Cell" />;
}

function TableRow2() {
  return (
    <div className="absolute border-[#f5f5f7] border-b border-solid h-[65.5px] left-0 top-[63.5px] w-[1102px]" data-name="Table Row">
      <TableCell7 />
      <TableCell8 />
      <TableCell9 />
      <TableCell10 />
      <TableCell11 />
      <TableCell12 />
      <TableCell13 />
    </div>
  );
}

function Container33() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[57.88px] not-italic text-[#1d1d1f] text-[13px] text-right top-0 tracking-[-0.0762px]" dir="auto">
        דוד לוי
      </p>
    </div>
  );
}

function Container34() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[15px] left-[58px] not-italic text-[#86868b] text-[10px] text-right top-0 tracking-[0.1172px]">034567890</p>
    </div>
  );
}

function Container32() {
  return (
    <div className="h-[34.5px] relative shrink-0 w-[57.219px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container33 />
        <Container34 />
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="bg-gradient-to-b from-[#e5e5ea] relative rounded-[33554400px] shrink-0 size-[32px] to-[#d2d2d7]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#6e6e73] text-[12px] text-right" dir="auto">
          ד
        </p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="absolute content-stretch flex gap-[10px] h-[34.5px] items-center left-[20px] pl-[67.109px] top-[14.5px] w-[166.328px]" data-name="Container">
      <Container32 />
      <Container35 />
    </div>
  );
}

function TableCell14() {
  return (
    <div className="absolute h-[63.5px] left-[895.67px] top-0 w-[206.328px]" data-name="Table Cell">
      <Container31 />
    </div>
  );
}

function TableCell15() {
  return (
    <div className="absolute h-[63.5px] left-[686.86px] top-0 w-[208.813px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[189.25px] not-italic text-[#1d1d1f] text-[13px] text-right top-[22px] tracking-[-0.0762px]" dir="auto">
        יונדאי טוסון 2024
      </p>
    </div>
  );
}

function Container36() {
  return (
    <div className="absolute h-[19.5px] left-[20px] top-[22px] w-[105.969px]" data-name="Container">
      <p className="-translate-x-full absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] left-[106.13px] not-italic text-[#1d1d1f] text-[13px] text-right top-0 tracking-[-0.0762px]">₪120,000</p>
    </div>
  );
}

function TableCell16() {
  return (
    <div className="absolute h-[63.5px] left-[540.89px] top-0 w-[145.969px]" data-name="Table Cell">
      <Container36 />
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[9.688px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.5px] left-[10px] not-italic text-[#c7c7cc] text-[11px] text-right top-0 tracking-[0.0645px]">—</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="absolute content-stretch flex h-[16.5px] items-start left-[20px] pl-[85.109px] top-[23.5px] w-[94.797px]" data-name="Container">
      <Text4 />
    </div>
  );
}

function TableCell17() {
  return (
    <div className="absolute h-[63.5px] left-[406.09px] top-0 w-[134.797px]" data-name="Table Cell">
      <Container37 />
    </div>
  );
}

function Text6() {
  return <div className="absolute bg-[#c7c7cc] left-[41.03px] rounded-[33554400px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function Text5() {
  return (
    <div className="absolute bg-[#f5f5f7] h-[24.5px] left-[116.78px] rounded-[33554400px] top-[19.5px] w-[57.031px]" data-name="Text">
      <Text6 />
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-[36px] not-italic text-[#86868b] text-[11px] text-right top-[4px] tracking-[0.0645px]" dir="auto">
        טיוטה
      </p>
    </div>
  );
}

function TableCell18() {
  return (
    <div className="absolute h-[63.5px] left-[212.28px] top-0 w-[193.813px]" data-name="Table Cell">
      <Text5 />
    </div>
  );
}

function TableCell19() {
  return (
    <div className="absolute h-[63.5px] left-[68px] top-0 w-[144.281px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[124.34px] not-italic text-[#86868b] text-[12px] text-right top-[22.75px]">11/02/2026</p>
    </div>
  );
}

function TableCell20() {
  return <div className="absolute h-[63.5px] left-0 top-0 w-[68px]" data-name="Table Cell" />;
}

function TableRow3() {
  return (
    <div className="absolute border-[#f5f5f7] border-b border-solid h-[63.5px] left-0 top-[129px] w-[1102px]" data-name="Table Row">
      <TableCell14 />
      <TableCell15 />
      <TableCell16 />
      <TableCell17 />
      <TableCell18 />
      <TableCell19 />
      <TableCell20 />
    </div>
  );
}

function Container40() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[67px] not-italic text-[#1d1d1f] text-[13px] text-right top-0 tracking-[-0.0762px]" dir="auto">
        רונית אברהם
      </p>
    </div>
  );
}

function Container41() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[15px] left-[66.47px] not-italic text-[#86868b] text-[10px] text-right top-0 tracking-[0.1172px]">045678901</p>
    </div>
  );
}

function Container39() {
  return (
    <div className="h-[34.5px] relative shrink-0 w-[66.047px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container40 />
        <Container41 />
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="bg-gradient-to-b from-[#e5e5ea] relative rounded-[33554400px] shrink-0 size-[32px] to-[#d2d2d7]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#6e6e73] text-[12px] text-right" dir="auto">
          ר
        </p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="absolute content-stretch flex gap-[10px] h-[34.5px] items-center left-[20px] pl-[58.281px] top-[14.5px] w-[166.328px]" data-name="Container">
      <Container39 />
      <Container42 />
    </div>
  );
}

function TableCell21() {
  return (
    <div className="absolute h-[63.5px] left-[895.67px] top-0 w-[206.328px]" data-name="Table Cell">
      <Container38 />
    </div>
  );
}

function TableCell22() {
  return (
    <div className="absolute h-[63.5px] left-[686.86px] top-0 w-[208.813px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[189.45px] not-italic text-[#1d1d1f] text-[13px] text-right top-[22px] tracking-[-0.0762px]" dir="auto">
        מאזדה 3 2020
      </p>
    </div>
  );
}

function Container43() {
  return (
    <div className="absolute h-[19.5px] left-[20px] top-[22px] w-[105.969px]" data-name="Container">
      <p className="-translate-x-full absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] left-[106px] not-italic text-[#1d1d1f] text-[13px] text-right top-0 tracking-[-0.0762px]">₪60,000</p>
    </div>
  );
}

function TableCell23() {
  return (
    <div className="absolute h-[63.5px] left-[540.89px] top-0 w-[145.969px]" data-name="Table Cell">
      <Container43 />
    </div>
  );
}

function Container45() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[2px] relative size-full">
        <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[13.5px] not-italic relative shrink-0 text-[#86868b] text-[9px] text-right tracking-[0.167px]" dir="auto">
          מ
        </p>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="absolute content-stretch flex h-[24px] items-start left-[20px] pl-[70.797px] top-[19.75px] w-[94.797px]" data-name="Container">
      <Container45 />
    </div>
  );
}

function TableCell24() {
  return (
    <div className="absolute h-[63.5px] left-[406.09px] top-0 w-[134.797px]" data-name="Table Cell">
      <Container44 />
    </div>
  );
}

function Text8() {
  return <div className="absolute bg-[#00bc7d] left-[63.42px] rounded-[33554400px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function Text7() {
  return (
    <div className="absolute bg-[#ecfdf5] h-[24.5px] left-[94.39px] rounded-[33554400px] top-[19.5px] w-[79.422px]" data-name="Text">
      <Text8 />
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-[58px] not-italic text-[#007a55] text-[11px] text-right top-[4px] tracking-[0.0645px]" dir="auto">
        הועבר כסף
      </p>
    </div>
  );
}

function TableCell25() {
  return (
    <div className="absolute h-[63.5px] left-[212.28px] top-0 w-[193.813px]" data-name="Table Cell">
      <Text7 />
    </div>
  );
}

function TableCell26() {
  return (
    <div className="absolute h-[63.5px] left-[68px] top-0 w-[144.281px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[124.36px] not-italic text-[#86868b] text-[12px] text-right top-[22.75px]">10/02/2026</p>
    </div>
  );
}

function TableCell27() {
  return <div className="absolute h-[63.5px] left-0 top-0 w-[68px]" data-name="Table Cell" />;
}

function TableRow4() {
  return (
    <div className="absolute border-[#f5f5f7] border-b border-solid h-[63.5px] left-0 top-[192.5px] w-[1102px]" data-name="Table Row">
      <TableCell21 />
      <TableCell22 />
      <TableCell23 />
      <TableCell24 />
      <TableCell25 />
      <TableCell26 />
      <TableCell27 />
    </div>
  );
}

function Container48() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[55.38px] not-italic text-[#1d1d1f] text-[13px] text-right top-0 tracking-[-0.0762px]" dir="auto">
        יוסי בניון
      </p>
    </div>
  );
}

function Container49() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[15px] left-[56px] not-italic text-[#86868b] text-[10px] text-right top-0 tracking-[0.1172px]">056789012</p>
    </div>
  );
}

function Container47() {
  return (
    <div className="h-[34.5px] relative shrink-0 w-[55.188px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container48 />
        <Container49 />
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="bg-gradient-to-b from-[#e5e5ea] relative rounded-[33554400px] shrink-0 size-[32px] to-[#d2d2d7]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#6e6e73] text-[12px] text-right" dir="auto">
          י
        </p>
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="absolute content-stretch flex gap-[10px] h-[34.5px] items-center left-[20px] pl-[69.141px] top-[14.5px] w-[166.328px]" data-name="Container">
      <Container47 />
      <Container50 />
    </div>
  );
}

function TableCell28() {
  return (
    <div className="absolute h-[63.5px] left-[895.67px] top-0 w-[206.328px]" data-name="Table Cell">
      <Container46 />
    </div>
  );
}

function TableCell29() {
  return (
    <div className="absolute h-[63.5px] left-[686.86px] top-0 w-[208.813px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Inter:Medium','Noto_Sans_Arabic:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[188.91px] not-italic text-[#1d1d1f] text-[13px] text-right top-[22px] tracking-[-0.0762px]" dir="auto">
        سكודה אוקטביה 2022
      </p>
    </div>
  );
}

function Container51() {
  return (
    <div className="absolute h-[19.5px] left-[20px] top-[22px] w-[105.969px]" data-name="Container">
      <p className="-translate-x-full absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] left-[106px] not-italic text-[#1d1d1f] text-[13px] text-right top-0 tracking-[-0.0762px]">₪90,000</p>
    </div>
  );
}

function TableCell30() {
  return (
    <div className="absolute h-[63.5px] left-[540.89px] top-0 w-[145.969px]" data-name="Table Cell">
      <Container51 />
    </div>
  );
}

function Container53() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[2px] relative size-full">
        <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[13.5px] not-italic relative shrink-0 text-[#86868b] text-[9px] text-right tracking-[0.167px]" dir="auto">
          פ
        </p>
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[2px] relative size-full">
        <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[13.5px] not-italic relative shrink-0 text-[#86868b] text-[9px] text-right tracking-[0.167px]" dir="auto">
          ה
        </p>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="absolute content-stretch flex h-[24px] items-start left-[20px] pl-[52.797px] top-[19.75px] w-[94.797px]" data-name="Container">
      <Container53 />
      <Container54 />
    </div>
  );
}

function TableCell31() {
  return (
    <div className="absolute h-[63.5px] left-[406.09px] top-0 w-[134.797px]" data-name="Table Cell">
      <Container52 />
    </div>
  );
}

function Text10() {
  return <div className="absolute bg-[#fb2c36] left-[38.69px] rounded-[33554400px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function Text9() {
  return (
    <div className="absolute bg-[#fef2f2] h-[24.5px] left-[119.13px] rounded-[33554400px] top-[19.5px] w-[54.688px]" data-name="Text">
      <Text10 />
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-[33px] not-italic text-[#e7000b] text-[11px] text-right top-[4px] tracking-[0.0645px]" dir="auto">
        נדחה
      </p>
    </div>
  );
}

function TableCell32() {
  return (
    <div className="absolute h-[63.5px] left-[212.28px] top-0 w-[193.813px]" data-name="Table Cell">
      <Text9 />
    </div>
  );
}

function TableCell33() {
  return (
    <div className="absolute h-[63.5px] left-[68px] top-0 w-[144.281px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[124.36px] not-italic text-[#86868b] text-[12px] text-right top-[22.75px]">10/02/2026</p>
    </div>
  );
}

function TableCell34() {
  return <div className="absolute h-[63.5px] left-0 top-0 w-[68px]" data-name="Table Cell" />;
}

function TableRow5() {
  return (
    <div className="absolute border-[#f5f5f7] border-b border-solid h-[63.5px] left-0 top-[256px] w-[1102px]" data-name="Table Row">
      <TableCell28 />
      <TableCell29 />
      <TableCell30 />
      <TableCell31 />
      <TableCell32 />
      <TableCell33 />
      <TableCell34 />
    </div>
  );
}

function Container57() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[55.94px] not-italic text-[#1d1d1f] text-[13px] text-right top-0 tracking-[-0.0762px]" dir="auto">
        מיכל ברק
      </p>
    </div>
  );
}

function Container58() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[15px] left-[56px] not-italic text-[#86868b] text-[10px] text-right top-0 tracking-[0.1172px]">067890123</p>
    </div>
  );
}

function Container56() {
  return (
    <div className="h-[34.5px] relative shrink-0 w-[55.266px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container57 />
        <Container58 />
      </div>
    </div>
  );
}

function Container59() {
  return (
    <div className="bg-gradient-to-b from-[#e5e5ea] relative rounded-[33554400px] shrink-0 size-[32px] to-[#d2d2d7]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#6e6e73] text-[12px] text-right" dir="auto">
          מ
        </p>
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div className="absolute content-stretch flex gap-[10px] h-[34.5px] items-center left-[20px] pl-[69.063px] top-[14.5px] w-[166.328px]" data-name="Container">
      <Container56 />
      <Container59 />
    </div>
  );
}

function TableCell35() {
  return (
    <div className="absolute h-[63px] left-[895.67px] top-0 w-[206.328px]" data-name="Table Cell">
      <Container55 />
    </div>
  );
}

function TableCell36() {
  return (
    <div className="absolute h-[63px] left-[686.86px] top-0 w-[208.813px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[188.83px] not-italic text-[#1d1d1f] text-[13px] text-right top-[22px] tracking-[-0.0762px]" dir="auto">
        ניסאן קשקאי 2025
      </p>
    </div>
  );
}

function Container60() {
  return (
    <div className="absolute h-[19.5px] left-[20px] top-[22px] w-[105.969px]" data-name="Container">
      <p className="-translate-x-full absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] left-[106.88px] not-italic text-[#1d1d1f] text-[13px] text-right top-0 tracking-[-0.0762px]">₪150,000</p>
    </div>
  );
}

function TableCell37() {
  return (
    <div className="absolute h-[63px] left-[540.89px] top-0 w-[145.969px]" data-name="Table Cell">
      <Container60 />
    </div>
  );
}

function Container62() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[2px] relative size-full">
        <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[13.5px] not-italic relative shrink-0 text-[#86868b] text-[9px] text-right tracking-[0.167px]" dir="auto">
          כ
        </p>
      </div>
    </div>
  );
}

function Container63() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[2px] relative size-full">
        <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[13.5px] not-italic relative shrink-0 text-[#86868b] text-[9px] text-right tracking-[0.167px]" dir="auto">
          ה
        </p>
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[2px] relative size-full">
        <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[13.5px] not-italic relative shrink-0 text-[#86868b] text-[9px] text-right tracking-[0.167px]" dir="auto">
          מ
        </p>
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="absolute content-stretch flex h-[24px] items-start left-[20px] pl-[34.797px] top-[19.75px] w-[94.797px]" data-name="Container">
      <Container62 />
      <Container63 />
      <Container64 />
    </div>
  );
}

function TableCell38() {
  return (
    <div className="absolute h-[63px] left-[406.09px] top-0 w-[134.797px]" data-name="Table Cell">
      <Container61 />
    </div>
  );
}

function Text12() {
  return <div className="absolute bg-[#0071e3] left-[87.78px] rounded-[33554400px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function Text11() {
  return (
    <div className="absolute bg-[#e8f4fd] h-[24.5px] left-[70.03px] rounded-[33554400px] top-[19.5px] w-[103.781px]" data-name="Text">
      <Text12 />
      <p className="-translate-x-full absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-[82px] not-italic text-[#0071e3] text-[11px] text-right top-[4px] tracking-[0.0645px]" dir="auto">
        בבדיקה ראשונית
      </p>
    </div>
  );
}

function TableCell39() {
  return (
    <div className="absolute h-[63px] left-[212.28px] top-0 w-[193.813px]" data-name="Table Cell">
      <Text11 />
    </div>
  );
}

function TableCell40() {
  return (
    <div className="absolute h-[63px] left-[68px] top-0 w-[144.281px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[124.28px] not-italic text-[#86868b] text-[12px] text-right top-[22.75px]">09/02/2026</p>
    </div>
  );
}

function TableCell41() {
  return <div className="absolute h-[63px] left-0 top-0 w-[68px]" data-name="Table Cell" />;
}

function TableRow6() {
  return (
    <div className="absolute h-[63px] left-0 top-[319.5px] w-[1102px]" data-name="Table Row">
      <TableCell35 />
      <TableCell36 />
      <TableCell37 />
      <TableCell38 />
      <TableCell39 />
      <TableCell40 />
      <TableCell41 />
    </div>
  );
}

function TableBody() {
  return (
    <div className="absolute h-[382.5px] left-0 top-[38px] w-[1102px]" data-name="Table Body">
      <TableRow1 />
      <TableRow2 />
      <TableRow3 />
      <TableRow4 />
      <TableRow5 />
      <TableRow6 />
    </div>
  );
}

function Table() {
  return (
    <div className="h-[420.5px] overflow-clip relative shrink-0 w-full" data-name="Table">
      <TableHeader />
      <TableBody />
    </div>
  );
}

function Icon4() {
  return (
    <div className="absolute left-0 size-[12px] top-[3px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d="M7.5 9L4.5 6L7.5 3" id="Vector" stroke="var(--stroke-0, #0071E3)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div className="h-[18px] relative shrink-0 w-[108.484px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[18px] left-[62.5px] not-italic text-[#0071e3] text-[12px] text-center top-0" dir="auto">{`הצג את כל הבקשות `}</p>
        <Icon4 />
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="bg-[#fafafa] h-[43px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[0.016px] pt-px relative size-full">
          <Button4 />
        </div>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="bg-white relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-start p-px relative w-full">
          <Container8 />
          <Table />
          <Container65 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.04)]" />
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[24px] relative shrink-0 w-[74.344px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[24px] left-0 not-italic text-[#1d1d1f] text-[16px] top-0 tracking-[-0.3125px]" dir="auto">
          מעקב מימון
        </p>
      </div>
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p90824c0} id="Vector" stroke="var(--stroke-0, #1D1D1F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M12 11.3333V6" id="Vector_2" stroke="var(--stroke-0, #1D1D1F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8.66667 11.3333V3.33333" id="Vector_3" stroke="var(--stroke-0, #1D1D1F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M5.33333 11.3333V9.33333" id="Vector_4" stroke="var(--stroke-0, #1D1D1F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container69() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[14px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon5 />
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center pl-[469.313px] relative size-full">
          <Heading2 />
          <Container69 />
        </div>
      </div>
    </div>
  );
}

function Icon6() {
  return (
    <div className="absolute left-[139.22px] size-[12px] top-[2.25px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_177_1264)" id="Icon">
          <path d={svgPaths.p3e7757b0} id="Vector" stroke="var(--stroke-0, #0071E3)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 3V6L8 7" id="Vector_2" stroke="var(--stroke-0, #0071E3)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_177_1264">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container72() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-full" data-name="Container">
      <Icon6 />
      <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] left-[102.06px] not-italic text-[#0071e3] text-[11px] top-0 tracking-[0.0645px]" dir="auto">
        בטיפול
      </p>
    </div>
  );
}

function Container73() {
  return (
    <div className="h-[39px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[39px] left-[64.42px] not-italic text-[#1d1d1f] text-[26px] top-0 tracking-[-0.4342px]">₪400K</p>
    </div>
  );
}

function Container74() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[16.5px] left-[78.89px] not-italic text-[#86868b] text-[11px] top-0 tracking-[0.0645px]" dir="auto">
        4 בקשות פעילות
      </p>
    </div>
  );
}

function Container71() {
  return (
    <div className="absolute bg-[rgba(232,244,253,0.3)] content-stretch flex flex-col gap-[6px] h-[116px] items-start left-[398.44px] pb-[2px] pt-[18px] px-[18px] rounded-[14px] top-0 w-[187.219px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,113,227,0.2)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container72 />
      <Container73 />
      <Container74 />
    </div>
  );
}

function Icon7() {
  return (
    <div className="absolute left-[141.22px] size-[12px] top-[2.25px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.p3a7e7417} id="Vector" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 3.5H11V6.5" id="Vector_2" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Container76() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-full" data-name="Container">
      <Icon7 />
      <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] left-[112.2px] not-italic text-[#096] text-[11px] top-0 tracking-[0.0645px]" dir="auto">
        אושר
      </p>
    </div>
  );
}

function Container77() {
  return (
    <div className="h-[39px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[39px] left-[83.08px] not-italic text-[#1d1d1f] text-[26px] top-0 tracking-[-0.4342px]">₪98K</p>
    </div>
  );
}

function Container78() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[16.5px] left-[110.23px] not-italic text-[#86868b] text-[11px] top-0 tracking-[0.0645px]" dir="auto">
        2 הלוואות
      </p>
    </div>
  );
}

function Container75() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[6px] h-[116px] items-start left-[199.22px] pb-px pt-[17px] px-[17px] rounded-[14px] top-0 w-[187.219px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container76 />
      <Container77 />
      <Container78 />
    </div>
  );
}

function Icon8() {
  return (
    <div className="absolute left-[141.22px] size-[12px] top-[2.25px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.p38532b20} id="Vector" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 8.5V4.5" id="Vector_2" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.5 8.5V2.5" id="Vector_3" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 8.5V7" id="Vector_4" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Container80() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-full" data-name="Container">
      <Icon8 />
      <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] left-[109.03px] not-italic text-[#9810fa] text-[11px] top-0 tracking-[0.0645px]" dir="auto">
        המרה
      </p>
    </div>
  );
}

function Container81() {
  return (
    <div className="h-[39px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[39px] left-[103.5px] not-italic text-[#1d1d1f] text-[26px] top-0 tracking-[-0.4342px]">17%</p>
    </div>
  );
}

function Container82() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[16.5px] left-[88.39px] not-italic text-[#86868b] text-[11px] top-0 tracking-[0.0645px]" dir="auto">
        מתוך 6 בקשות
      </p>
    </div>
  );
}

function Container79() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[6px] h-[116px] items-start left-0 pb-px pt-[17px] px-[17px] rounded-[14px] top-0 w-[187.219px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container80 />
      <Container81 />
      <Container82 />
    </div>
  );
}

function Container70() {
  return (
    <div className="h-[116px] relative shrink-0 w-full" data-name="Container">
      <Container71 />
      <Container75 />
      <Container79 />
    </div>
  );
}

function Container84() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[19.5px] left-[477.64px] not-italic text-[#1d1d1f] text-[13px] top-0 tracking-[-0.0762px]" dir="auto">
        פרטי בקשות דחופות
      </p>
    </div>
  );
}

function Text13() {
  return (
    <div className="h-[18px] relative shrink-0 w-[73.781px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#e7000b] text-[12px] top-0" dir="auto">
          מסמכים חסרים
        </p>
      </div>
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p3ba1200} id="Vector" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M7 5.25V7.58333" id="Vector_2" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M7 9.91667H7.00583" id="Vector_3" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Container86() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[18px] items-center left-[17px] pl-[455.875px] top-[17px] w-[551.656px]" data-name="Container">
      <Text13 />
      <Icon9 />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute h-[18px] left-[17px] top-[47px] w-[551.656px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[18px] left-[211.8px] not-italic text-[#6e6e73] text-[12px] top-0" dir="auto">
        על הבקשות הבאות להשלים מסמכים לפני שניתן להמשיך בתהליך האישור
      </p>
    </div>
  );
}

function Button5() {
  return (
    <div className="bg-[#1d1d1f] h-[28.5px] relative rounded-[10px] shrink-0 w-[86.922px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-[43px] not-italic text-[11px] text-center text-white top-[6px] tracking-[0.0645px]" dir="auto">
          השלם מסמכים
        </p>
      </div>
    </div>
  );
}

function Container89() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[0] left-0 not-italic text-[#1d1d1f] text-[0px] top-[3px]" dir="auto">
          <span className="leading-[18px] text-[12px]">ישראל ישראלי</span>
          <span className="font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[16.5px] text-[#86868b] text-[11px] tracking-[0.0645px]">· 2 מסמכים חסרים</span>
        </p>
      </div>
    </div>
  );
}

function Icon10() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.pbb9d080} id="Vector" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 4.5V6.5" id="Vector_2" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 8.5H6.005" id="Vector_3" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Container90() {
  return (
    <div className="bg-[#ffe2e2] relative rounded-[33554400px] shrink-0 size-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon10 />
      </div>
    </div>
  );
}

function Container88() {
  return (
    <div className="h-[28px] relative shrink-0 w-[194.906px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Container89 />
        <Container90 />
      </div>
    </div>
  );
}

function Container87() {
  return (
    <div className="absolute content-stretch flex h-[49.5px] items-center justify-between left-[17px] pt-px top-[81px] w-[551.656px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(255,226,226,0.6)] border-solid border-t inset-0 pointer-events-none" />
      <Button5 />
      <Container88 />
    </div>
  );
}

function Button6() {
  return (
    <div className="bg-[#1d1d1f] h-[28.5px] relative rounded-[10px] shrink-0 w-[86.922px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-[43px] not-italic text-[11px] text-center text-white top-[6px] tracking-[0.0645px]" dir="auto">
          השלם מסמכים
        </p>
      </div>
    </div>
  );
}

function Container93() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[0] left-0 not-italic text-[#1d1d1f] text-[0px] top-[3px]" dir="auto">
          <span className="leading-[18px] text-[12px]">מיכל ברק</span>
          <span className="font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[16.5px] text-[#86868b] text-[11px] tracking-[0.0645px]">· 3 מסמכים חסרים</span>
        </p>
      </div>
    </div>
  );
}

function Icon11() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.pbb9d080} id="Vector" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 4.5V6.5" id="Vector_2" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 8.5H6.005" id="Vector_3" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Container94() {
  return (
    <div className="bg-[#ffe2e2] relative rounded-[33554400px] shrink-0 size-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon11 />
      </div>
    </div>
  );
}

function Container92() {
  return (
    <div className="h-[28px] relative shrink-0 w-[173.266px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Container93 />
        <Container94 />
      </div>
    </div>
  );
}

function Container91() {
  return (
    <div className="absolute content-stretch flex h-[49.5px] items-center justify-between left-[17px] pt-px top-[130.5px] w-[551.656px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(255,226,226,0.6)] border-solid border-t inset-0 pointer-events-none" />
      <Button6 />
      <Container92 />
    </div>
  );
}

function Container85() {
  return (
    <div className="bg-[#f6f2fb] h-[197px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#b99cfa] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container86 />
      <Paragraph1 />
      <Container87 />
      <Container91 />
    </div>
  );
}

function Container83() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[228.5px] items-start relative shrink-0 w-full" data-name="Container">
      <Container84 />
      <Container85 />
    </div>
  );
}

function Container67() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[20px] h-[466.5px] items-start left-[468.34px] pb-px pt-[25px] px-[25px] rounded-[16px] top-0 w-[635.656px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.04)]" />
      <Container68 />
      <Container70 />
      <Container83 />
    </div>
  );
}

function Icon12() {
  return (
    <div className="absolute left-[11px] size-[12px] top-[10px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d="M3 4.5L6 7.5L9 4.5" id="Vector" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Button7() {
  return (
    <div className="h-[32px] relative rounded-[10px] shrink-0 w-[60.938px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[18px] left-[38.5px] not-italic text-[#86868b] text-[12px] text-center top-[7px]" dir="auto">
          ניהול
        </p>
        <Icon12 />
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[24px] left-0 not-italic text-[#1d1d1f] text-[16px] top-0 tracking-[-0.3125px]" dir="auto">
          לטיפולך היום
        </p>
      </div>
    </div>
  );
}

function Icon13() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p1ce3c700} id="Vector" stroke="var(--stroke-0, #1D1D1F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1a06de00} id="Vector_2" stroke="var(--stroke-0, #1D1D1F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container99() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[14px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon13 />
      </div>
    </div>
  );
}

function Container98() {
  return (
    <div className="h-[32px] relative shrink-0 w-[126.641px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center relative size-full">
        <Heading3 />
        <Container99 />
      </div>
    </div>
  );
}

function Container97() {
  return (
    <div className="absolute content-stretch flex h-[32px] items-center justify-between left-[25px] top-[25px] w-[398.328px]" data-name="Container">
      <Button7 />
      <Container98 />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="absolute h-[18px] left-[25px] top-[61px] w-[356.328px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[18px] left-[197.38px] not-italic text-[#86868b] text-[12px] top-0" dir="auto">
        משימות שדורשות את תשומת לבך
      </p>
    </div>
  );
}

function Container102() {
  return (
    <div className="absolute h-[24px] left-[75.33px] top-[20px] w-[257px]" data-name="Container">
      <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[125.31px] not-italic text-[#1d1d1f] text-[13px] top-[2px] tracking-[-0.0762px]" dir="auto">
        מסמכים ממתינים להעלאה
      </p>
    </div>
  );
}

function Button8() {
  return (
    <div className="absolute border border-[#e5e5ea] border-solid h-[30.5px] left-[12px] rounded-[10px] top-[16.75px] w-[49.328px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-[24px] not-italic text-[#1d1d1f] text-[11px] text-center top-[6px] tracking-[0.0645px]" dir="auto">
        צפייה
      </p>
    </div>
  );
}

function Icon14() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Icon">
          <path d={svgPaths.p3a382d00} id="Vector" stroke="var(--stroke-0, #155DFC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p678c080} id="Vector_2" stroke="var(--stroke-0, #155DFC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M7.5 6.75H6" id="Vector_3" stroke="var(--stroke-0, #155DFC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M12 9.75H6" id="Vector_4" stroke="var(--stroke-0, #155DFC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M12 12.75H6" id="Vector_5" stroke="var(--stroke-0, #155DFC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Container104() {
  return (
    <div className="absolute bg-[#eff6ff] content-stretch flex items-center justify-center left-0 rounded-[14px] size-[40px] top-0" data-name="Container">
      <Icon14 />
    </div>
  );
}

function Text14() {
  return (
    <div className="absolute bg-[#155dfc] content-stretch flex items-center justify-center left-[-6px] px-[4px] rounded-[33554400px] size-[18px] top-[-6px]" data-name="Text">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[13.5px] not-italic relative shrink-0 text-[9px] text-white tracking-[0.167px]">11</p>
    </div>
  );
}

function Container103() {
  return (
    <div className="absolute left-[346.33px] size-[40px] top-[12px]" data-name="Container">
      <Container104 />
      <Text14 />
    </div>
  );
}

function Container101() {
  return (
    <div className="h-[64px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <Container102 />
      <Button8 />
      <Container103 />
    </div>
  );
}

function Container106() {
  return (
    <div className="absolute h-[24px] left-[75.33px] top-[20px] w-[257px]" data-name="Container">
      <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[158px] not-italic text-[#1d1d1f] text-[13px] top-[2px] tracking-[-0.0762px]" dir="auto">
        בקשות לשידור חוזר
      </p>
    </div>
  );
}

function Button9() {
  return (
    <div className="absolute border border-[#e5e5ea] border-solid h-[30.5px] left-[12px] rounded-[10px] top-[16.75px] w-[49.328px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-[24px] not-italic text-[#1d1d1f] text-[11px] text-center top-[6px] tracking-[0.0645px]" dir="auto">
        צפייה
      </p>
    </div>
  );
}

function Icon15() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_177_1209)" id="Icon">
          <path d={svgPaths.p26c16f70} id="Vector" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p7fc5d00} id="Vector_2" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_177_1209">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container108() {
  return (
    <div className="absolute bg-[#faf5ff] content-stretch flex items-center justify-center left-0 rounded-[14px] size-[40px] top-0" data-name="Container">
      <Icon15 />
    </div>
  );
}

function Text15() {
  return (
    <div className="absolute bg-[#9810fa] content-stretch flex items-center justify-center left-[-6px] px-[4px] rounded-[33554400px] size-[18px] top-[-6px]" data-name="Text">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[13.5px] not-italic relative shrink-0 text-[9px] text-white tracking-[0.167px]">1</p>
    </div>
  );
}

function Container107() {
  return (
    <div className="absolute left-[346.33px] size-[40px] top-[12px]" data-name="Container">
      <Container108 />
      <Text15 />
    </div>
  );
}

function Container105() {
  return (
    <div className="h-[64px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <Container106 />
      <Button9 />
      <Container107 />
    </div>
  );
}

function Container110() {
  return (
    <div className="absolute h-[24px] left-[75.33px] top-[20px] w-[257px]" data-name="Container">
      <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[133.83px] not-italic text-[#1d1d1f] text-[13px] top-[2px] tracking-[-0.0762px]" dir="auto">
        אישורים עקרוניים לטיפול
      </p>
    </div>
  );
}

function Button10() {
  return (
    <div className="absolute border border-[#e5e5ea] border-solid h-[30.5px] left-[12px] rounded-[10px] top-[16.75px] w-[49.328px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-[24px] not-italic text-[#1d1d1f] text-[11px] text-center top-[6px] tracking-[0.0645px]" dir="auto">
        צפייה
      </p>
    </div>
  );
}

function Icon16() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_177_1205)" id="Icon">
          <path d={svgPaths.p3dc49580} id="Vector" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M6.75 9L8.25 10.5L11.25 7.5" id="Vector_2" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_177_1205">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container112() {
  return (
    <div className="absolute bg-[#ecfdf5] content-stretch flex items-center justify-center left-0 rounded-[14px] size-[40px] top-0" data-name="Container">
      <Icon16 />
    </div>
  );
}

function Text16() {
  return (
    <div className="absolute bg-[#096] content-stretch flex items-center justify-center left-[-6px] px-[4px] rounded-[33554400px] size-[18px] top-[-6px]" data-name="Text">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[13.5px] not-italic relative shrink-0 text-[9px] text-white tracking-[0.167px]">1</p>
    </div>
  );
}

function Container111() {
  return (
    <div className="absolute left-[346.33px] size-[40px] top-[12px]" data-name="Container">
      <Container112 />
      <Text16 />
    </div>
  );
}

function Container109() {
  return (
    <div className="h-[64px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <Container110 />
      <Button10 />
      <Container111 />
    </div>
  );
}

function Container114() {
  return (
    <div className="absolute h-[24px] left-[75.33px] top-[20px] w-[257px]" data-name="Container">
      <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[152.28px] not-italic text-[#1d1d1f] text-[13px] top-[2px] tracking-[-0.0762px]" dir="auto">
        פערי מימון (השלמה)
      </p>
    </div>
  );
}

function Button11() {
  return (
    <div className="absolute border border-[#e5e5ea] border-solid h-[30.5px] left-[12px] rounded-[10px] top-[16.75px] w-[49.328px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-[24px] not-italic text-[#1d1d1f] text-[11px] text-center top-[6px] tracking-[0.0645px]" dir="auto">
        צפייה
      </p>
    </div>
  );
}

function Icon17() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Icon">
          <path d={svgPaths.p37f3ef00} id="Vector" stroke="var(--stroke-0, #F54900)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M9 6.75V9.75" id="Vector_2" stroke="var(--stroke-0, #F54900)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M9 12.75H9.0075" id="Vector_3" stroke="var(--stroke-0, #F54900)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Container116() {
  return (
    <div className="absolute bg-[#fff7ed] content-stretch flex items-center justify-center left-0 rounded-[14px] size-[40px] top-0" data-name="Container">
      <Icon17 />
    </div>
  );
}

function Text17() {
  return (
    <div className="absolute bg-[#f54900] content-stretch flex items-center justify-center left-[-6px] px-[4px] rounded-[33554400px] size-[18px] top-[-6px]" data-name="Text">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[13.5px] not-italic relative shrink-0 text-[9px] text-white tracking-[0.167px]">1</p>
    </div>
  );
}

function Container115() {
  return (
    <div className="absolute left-[346.33px] size-[40px] top-[12px]" data-name="Container">
      <Container116 />
      <Text17 />
    </div>
  );
}

function Container113() {
  return (
    <div className="h-[64px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <Container114 />
      <Button11 />
      <Container115 />
    </div>
  );
}

function Container118() {
  return (
    <div className="absolute h-[24px] left-[75.33px] top-[20px] w-[257px]" data-name="Container">
      <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[169px] not-italic text-[#1d1d1f] text-[13px] top-[2px] tracking-[-0.0762px]" dir="auto">
        טיוטות לא גמורות
      </p>
    </div>
  );
}

function Button12() {
  return (
    <div className="absolute border border-[#e5e5ea] border-solid h-[30.5px] left-[12px] rounded-[10px] top-[16.75px] w-[49.328px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-[24px] not-italic text-[#1d1d1f] text-[11px] text-center top-[6px] tracking-[0.0645px]" dir="auto">
        צפייה
      </p>
    </div>
  );
}

function Icon18() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Icon">
          <path d={svgPaths.p22c79200} id="Vector" stroke="var(--stroke-0, #009689)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p173d700} id="Vector_2" stroke="var(--stroke-0, #009689)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M9 8.25H12" id="Vector_3" stroke="var(--stroke-0, #009689)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M9 12H12" id="Vector_4" stroke="var(--stroke-0, #009689)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M6 8.25H6.0075" id="Vector_5" stroke="var(--stroke-0, #009689)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M6 12H6.0075" id="Vector_6" stroke="var(--stroke-0, #009689)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Container120() {
  return (
    <div className="absolute bg-[#f0fdfa] content-stretch flex items-center justify-center left-0 rounded-[14px] size-[40px] top-0" data-name="Container">
      <Icon18 />
    </div>
  );
}

function Text18() {
  return (
    <div className="absolute bg-[#009689] content-stretch flex items-center justify-center left-[-6px] px-[4px] rounded-[33554400px] size-[18px] top-[-6px]" data-name="Text">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[13.5px] not-italic relative shrink-0 text-[9px] text-white tracking-[0.167px]">1</p>
    </div>
  );
}

function Container119() {
  return (
    <div className="absolute left-[346.33px] size-[40px] top-[12px]" data-name="Container">
      <Container120 />
      <Text18 />
    </div>
  );
}

function Container117() {
  return (
    <div className="h-[64px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <Container118 />
      <Button12 />
      <Container119 />
    </div>
  );
}

function Container122() {
  return (
    <div className="absolute h-[24px] left-[75.33px] top-[20px] w-[257px]" data-name="Container">
      <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] left-[171.47px] not-italic text-[#1d1d1f] text-[13px] top-[2px] tracking-[-0.0762px]" dir="auto">
        חתימות ממתינות
      </p>
    </div>
  );
}

function Button13() {
  return (
    <div className="absolute border border-[#e5e5ea] border-solid h-[30.5px] left-[12px] rounded-[10px] top-[16.75px] w-[49.328px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-[24px] not-italic text-[#1d1d1f] text-[11px] text-center top-[6px] tracking-[0.0645px]" dir="auto">
        צפייה
      </p>
    </div>
  );
}

function Icon19() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Icon">
          <path d={svgPaths.p3840bd70} id="Vector" stroke="var(--stroke-0, #E7000B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Container124() {
  return (
    <div className="absolute bg-[#fef2f2] content-stretch flex items-center justify-center left-0 rounded-[14px] size-[40px] top-0" data-name="Container">
      <Icon19 />
    </div>
  );
}

function Text19() {
  return (
    <div className="absolute bg-[#fb2c36] content-stretch flex items-center justify-center left-[-6px] px-[4px] rounded-[33554400px] size-[18px] top-[-6px]" data-name="Text">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[13.5px] not-italic relative shrink-0 text-[9px] text-white tracking-[0.167px]">2</p>
    </div>
  );
}

function Container123() {
  return (
    <div className="absolute left-[346.33px] size-[40px] top-[12px]" data-name="Container">
      <Container124 />
      <Text19 />
    </div>
  );
}

function Container121() {
  return (
    <div className="h-[64px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <Container122 />
      <Button13 />
      <Container123 />
    </div>
  );
}

function Container100() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] h-[404px] items-start left-[25px] top-[99px] w-[398.328px]" data-name="Container">
      <Container101 />
      <Container105 />
      <Container109 />
      <Container113 />
      <Container117 />
      <Container121 />
    </div>
  );
}

function Container96() {
  return (
    <div className="bg-white h-[528px] relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.04)]" />
      <Container97 />
      <Paragraph2 />
      <Container100 />
    </div>
  );
}

function Text20() {
  return (
    <div className="absolute h-[36px] left-[34.75px] top-0 w-[53.766px]" data-name="Text">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[36px] left-0 not-italic text-[24px] text-white top-0 tracking-[0.0703px]">68%</p>
    </div>
  );
}

function Text21() {
  return (
    <div className="absolute h-[16.5px] left-0 top-[15px] w-[28.75px]" data-name="Text">
      <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[16.5px] left-0 not-italic text-[11px] text-[rgba(255,255,255,0.5)] top-0 tracking-[0.3395px] uppercase" dir="auto">
        מהיעד
      </p>
    </div>
  );
}

function Container127() {
  return (
    <div className="h-[36px] relative shrink-0 w-[88.516px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text20 />
        <Text21 />
      </div>
    </div>
  );
}

function Text22() {
  return (
    <div className="h-[21px] relative shrink-0 w-[97.906px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[21px] left-0 not-italic text-[14px] text-[rgba(255,255,255,0.9)] top-0 tracking-[-0.1504px]" dir="auto">
          התקדמות חודשית
        </p>
      </div>
    </div>
  );
}

function Container126() {
  return (
    <div className="content-stretch flex h-[36px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container127 />
      <Text22 />
    </div>
  );
}

function Container129() {
  return <div className="bg-[#846fb3] h-[8px] rounded-[33554400px] shrink-0 w-full" data-name="Container" />;
}

function Container128() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] h-[8px] relative rounded-[33554400px] shrink-0 w-full" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pl-[128.109px] relative size-full">
          <Container129 />
        </div>
      </div>
    </div>
  );
}

function Container132() {
  return (
    <div className="h-[27px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[27px] left-[62.69px] not-italic text-[18px] text-center text-white top-px tracking-[-0.4395px]">₪98K</p>
    </div>
  );
}

function Container133() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-1/2 absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[15px] left-[62.94px] not-italic text-[10px] text-[rgba(255,255,255,0.5)] text-center top-0 tracking-[0.1172px]" dir="auto">
        אושר החודש
      </p>
    </div>
  );
}

function Container131() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[2px] h-[44px] items-start left-[274.89px] top-0 w-[125.438px]" data-name="Container">
      <Container132 />
      <Container133 />
    </div>
  );
}

function Container135() {
  return (
    <div className="h-[27px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[27px] left-[61.56px] not-italic text-[18px] text-center text-white top-px tracking-[-0.4395px]">₪145K</p>
    </div>
  );
}

function Container136() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-1/2 absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[15px] left-[61.86px] not-italic text-[10px] text-[rgba(255,255,255,0.5)] text-center top-0 tracking-[0.1172px]" dir="auto">
        יעד חודשי
      </p>
    </div>
  );
}

function Container134() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[2px] h-[44px] items-start left-[137.45px] px-px top-0 w-[125.438px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-l border-r border-solid inset-0 pointer-events-none" />
      <Container135 />
      <Container136 />
    </div>
  );
}

function Container138() {
  return (
    <div className="h-[27px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[27px] left-[62.72px] not-italic text-[18px] text-center text-white top-px tracking-[-0.4395px]">8</p>
    </div>
  );
}

function Container139() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-1/2 absolute font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[15px] left-[63.69px] not-italic text-[10px] text-[rgba(255,255,255,0.5)] text-center top-0 tracking-[0.1172px]" dir="auto">
        עסקאות
      </p>
    </div>
  );
}

function Container137() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[2px] h-[44px] items-start left-0 top-0 w-[125.453px]" data-name="Container">
      <Container138 />
      <Container139 />
    </div>
  );
}

function Container130() {
  return (
    <div className="h-[44px] relative shrink-0 w-full" data-name="Container">
      <Container131 />
      <Container134 />
      <Container137 />
    </div>
  );
}

function Container125() {
  return (
    <div className="bg-[#2c233f] h-[168px] relative rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[16px] items-start pt-[24px] px-[24px] relative size-full">
        <Container126 />
        <Container128 />
        <Container130 />
      </div>
    </div>
  );
}

function Container95() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[20px] h-[716px] items-start left-[0.02px] top-0 w-[448.328px]" data-name="Container">
      <Container96 />
      <Container125 />
    </div>
  );
}

function Container66() {
  return (
    <div className="h-[716px] relative shrink-0 w-full" data-name="Container">
      <Container67 />
      <Container95 />
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[20px] h-[1278px] items-start left-[519px] px-[24px] top-[230.5px] w-[1152px]" data-name="Container">
      <Container7 />
      <Container66 />
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[1556.5px] relative shrink-0 w-full" data-name="Container">
      <Container3 />
      <Container6 />
    </div>
  );
}

function MainContent() {
  return (
    <div className="bg-[#f5f5f7] content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative w-full" data-name="Main Content">
      <Frame />
      <Container2 />
    </div>
  );
}

function Container1() {
  return (
    <div className="h-full relative shrink-0 w-[2186px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <MainContent />
      </div>
    </div>
  );
}

function Container141() {
  return (
    <div className="bg-[#b99cfa] flex-[1_0_0] h-[32px] min-h-px min-w-px relative rounded-[4px]" data-name="Container">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-[0.008px] relative size-full">
          <div className="h-[24.584px] relative shrink-0 w-[12.219px]" data-name="Exclude">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.2191 24.5839">
              <path d={svgPaths.p292e8f40} fill="var(--fill-0, #2C233F)" id="Exclude" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container140() {
  return (
    <div className="relative shrink-0 size-[64px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#1d293d] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pb-px px-[16px] relative size-full">
        <Container141 />
      </div>
    </div>
  );
}

function Icon20() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p1fc96a00} id="Vector" stroke="var(--stroke-0, #766D88)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p33089d00} id="Vector_2" stroke="var(--stroke-0, #766D88)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p49cfa80} id="Vector_3" stroke="var(--stroke-0, #766D88)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p1cfbf300} id="Vector_4" stroke="var(--stroke-0, #766D88)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Button14() {
  return (
    <div className="content-stretch flex h-[44px] items-center justify-center relative rounded-[10px] shrink-0 w-full" data-name="Button">
      <Icon20 />
    </div>
  );
}

function Icon21() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p3713e00} id="Vector" stroke="var(--stroke-0, #766D88)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.pd2076c0} id="Vector_2" stroke="var(--stroke-0, #766D88)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M8.33333 7.5H6.66667" id="Vector_3" stroke="var(--stroke-0, #766D88)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M13.3333 10.8333H6.66667" id="Vector_4" stroke="var(--stroke-0, #766D88)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M13.3333 14.1667H6.66667" id="Vector_5" stroke="var(--stroke-0, #766D88)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Button15() {
  return (
    <div className="content-stretch flex h-[44px] items-center justify-center relative rounded-[10px] shrink-0 w-full" data-name="Button">
      <Icon21 />
    </div>
  );
}

function Icon22() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p25397b80} id="Vector" stroke="var(--stroke-0, #766D88)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2c4f400} id="Vector_2" stroke="var(--stroke-0, #766D88)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2241fff0} id="Vector_3" stroke="var(--stroke-0, #766D88)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.pae3c380} id="Vector_4" stroke="var(--stroke-0, #766D88)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Button16() {
  return (
    <div className="content-stretch flex h-[44px] items-center justify-center relative rounded-[10px] shrink-0 w-full" data-name="Button">
      <Icon22 />
    </div>
  );
}

function Container142() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[64px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start overflow-clip pt-[24px] px-[12px] relative rounded-[inherit] size-full">
        <Button14 />
        <Button15 />
        <Button16 />
      </div>
    </div>
  );
}

function Icon23() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.ped54800} id="Vector" stroke="var(--stroke-0, #766D88)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3b27f100} id="Vector_2" stroke="var(--stroke-0, #766D88)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Button17() {
  return (
    <div className="content-stretch flex h-[44px] items-center justify-center relative rounded-[10px] shrink-0 w-full" data-name="Button">
      <Icon23 />
    </div>
  );
}

function Icon24() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p38966ca0} id="Vector" stroke="var(--stroke-0, #766D88)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p14ca9100} id="Vector_2" stroke="var(--stroke-0, #766D88)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M17.5 10H7.5" id="Vector_3" stroke="var(--stroke-0, #766D88)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Button18() {
  return (
    <div className="content-stretch flex h-[44px] items-center justify-center relative rounded-[10px] shrink-0 w-full" data-name="Button">
      <Icon24 />
    </div>
  );
}

function Icon25() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M2.66667 8H13.3333" id="Vector" stroke="var(--stroke-0, #766D88)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M2.66667 4H13.3333" id="Vector_2" stroke="var(--stroke-0, #766D88)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M2.66667 12H13.3333" id="Vector_3" stroke="var(--stroke-0, #766D88)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button19() {
  return (
    <div className="content-stretch flex h-[48px] items-center justify-center relative shrink-0 w-full" data-name="Button">
      <Icon25 />
    </div>
  );
}

function Container143() {
  return (
    <div className="h-[169px] relative shrink-0 w-[64px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#766d88] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start pt-[13px] px-[12px] relative size-full">
        <Button17 />
        <Button18 />
        <Button19 />
      </div>
    </div>
  );
}

function Sidebar() {
  return (
    <div className="bg-[#2c233f] h-full relative shrink-0 w-[64px]" data-name="Sidebar">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container140 />
        <Container142 />
        <Container143 />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="bg-[#f5f5f7] content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px overflow-clip relative w-full" data-name="Container">
      <Container1 />
      <Sidebar />
    </div>
  );
}

export default function CarLoanManagementPrototype() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="Car Loan Management Prototype">
      <Section />
      <Container />
    </div>
  );
}