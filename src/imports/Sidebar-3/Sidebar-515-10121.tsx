import svgPaths from "./svg-e4e3789hwb";

function Text() {
  return <div className="bg-[#c7c7cc] rounded-[33554400px] shrink-0 size-[6px]" data-name="Text" />;
}

function StatusBadge() {
  return (
    <div className="bg-[#f5f5f7] content-stretch flex gap-[5px] items-center px-[10px] py-[2px] relative rounded-[33554400px] shrink-0" data-name="StatusBadge">
      <p className="font-['Heebo:Medium',sans-serif] leading-[16.5px] not-italic relative shrink-0 text-[#86868b] text-[11px] text-right whitespace-nowrap" dir="auto">
        טיוטה
      </p>
      <Text />
    </div>
  );
}

function Heading() {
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

function Container1() {
  return (
    <div className="content-stretch flex gap-[12px] h-[25.5px] items-center justify-end relative shrink-0 w-full" data-name="Container">
      <Heading />
    </div>
  );
}

function Container() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[24px] py-[20px] relative w-full">
        <Container1 />
      </div>
    </div>
  );
}

function Button() {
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

function Icon() {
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

function Button1() {
  return (
    <div className="bg-[#1250ff] relative rounded-[33554400px] shadow-[0px_0px_0px_0px_rgba(2,169,92,0.12)] shrink-0 size-[28px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[5.5px] relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function Container6() {
  return <div className="bg-[#e5e5ea] flex-[17_0_0] min-h-px min-w-px rounded-[33554400px] w-[2px]" data-name="Container" />;
}

function Container5() {
  return (
    <div className="h-[50px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[5px] relative size-full">
        <Button1 />
        <Container6 />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-start relative w-full">
        <Button />
        <Container5 />
      </div>
    </div>
  );
}

function Button2() {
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

function Icon1() {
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

function Button3() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[28px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[7.5px] py-[2px] relative size-full">
        <Icon1 />
      </div>
    </div>
  );
}

function Container9() {
  return <div className="bg-[#e5e5ea] flex-[17_0_0] min-h-px min-w-px rounded-[33554400px] w-[2px]" data-name="Container" />;
}

function Container8() {
  return (
    <div className="h-[45px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Button3 />
        <Container9 />
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="h-[45px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-start relative size-full">
        <Button2 />
        <Container8 />
      </div>
    </div>
  );
}

function Button4() {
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

function Icon2() {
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

function Button5() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[28px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[7.5px] py-[2px] relative size-full">
        <Icon2 />
      </div>
    </div>
  );
}

function Container12() {
  return <div className="bg-[#e5e5ea] flex-[17_0_0] min-h-px min-w-px rounded-[33554400px] w-[2px]" data-name="Container" />;
}

function Container11() {
  return (
    <div className="h-[45px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Button5 />
        <Container12 />
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[45px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-start relative size-full">
        <Button4 />
        <Container11 />
      </div>
    </div>
  );
}

function Button6() {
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

function Icon3() {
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

function Button7() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[28px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[7.5px] py-[2px] relative size-full">
        <Icon3 />
      </div>
    </div>
  );
}

function Container15() {
  return <div className="bg-[#e5e5ea] flex-[17_0_0] min-h-px min-w-px rounded-[33554400px] w-[2px]" data-name="Container" />;
}

function Container14() {
  return (
    <div className="h-[45px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Button7 />
        <Container15 />
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[45px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-start relative size-full">
        <Button6 />
        <Container14 />
      </div>
    </div>
  );
}

function Button8() {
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

function Icon4() {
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

function Button9() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[28px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[7.5px] py-[2px] relative size-full">
        <Icon4 />
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="h-[45px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Button9 />
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-start relative size-full">
        <Button8 />
        <Container17 />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col h-[225px] items-start relative shrink-0 w-full" data-name="Container">
      <Container4 />
      <Container7 />
      <Container10 />
      <Container13 />
      <Container16 />
    </div>
  );
}

function Container2() {
  return (
    <div className="flex-[934.5_0_0] min-h-px min-w-px relative w-full" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[16px] px-[16px] relative size-full">
          <Container3 />
        </div>
      </div>
    </div>
  );
}

function LoanSidebar() {
  return (
    <div className="bg-white content-stretch flex flex-col h-[993px] items-start overflow-clip relative shrink-0 w-full" data-name="LoanSidebar">
      <Container />
      <Container2 />
    </div>
  );
}

export default function Sidebar() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start pl-px relative shadow-[2px_0px_12px_0px_rgba(0,0,0,0.02)] size-full" data-name="Sidebar">
      <LoanSidebar />
    </div>
  );
}