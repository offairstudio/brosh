import svgPaths from "./svg-vzfolo0k5n";

function Section() {
  return <div className="h-0 shrink-0 w-full" data-name="Section" />;
}

function Container3() {
  return (
    <div className="h-[67px] relative shrink-0 w-[68px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 68 67">
        <g id="Container">
          <path d={svgPaths.p38520500} fill="var(--fill-0, #B99CFA)" />
          <path d={svgPaths.p11558cc0} fill="var(--fill-0, #2C233F)" id="Exclude" />
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col items-center not-italic relative shrink-0 text-center w-full">
      <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[39px] relative shrink-0 text-[26px] text-white tracking-[-0.4342px]" dir="auto">
        ברוש
      </p>
      <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[21px] relative shrink-0 text-[#d1bbff] text-[14px] tracking-[-0.1504px]" dir="auto">
        פורטל מימון רכב מתקדם
      </p>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[13px] items-center left-[40px] top-[22.75px] w-[368px]">
      <Container3 />
      <Frame1 />
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute bg-[#2c233f] h-[216px] left-0 top-0 w-[448px]" data-name="Container">
      <Frame />
    </div>
  );
}

function Label() {
  return (
    <div className="absolute content-stretch flex h-[15px] items-start left-[333.91px] top-[5.5px] w-[50.086px]" data-name="Label">
      <p className="font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] not-italic relative shrink-0 text-[#86868b] text-[13px] tracking-[-0.0762px]" dir="auto">
        מספר נייד
      </p>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_182_145)" id="Icon">
          <path d={svgPaths.p2a44c680} id="Vector" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
        <defs>
          <clipPath id="clip0_182_145">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function PhoneInput() {
  return (
    <div className="absolute bg-[#f5f5f7] content-stretch flex h-[48px] items-center justify-between left-0 overflow-clip px-[16px] py-[12px] rounded-[14px] top-0 w-[384px]" data-name="Phone Input">
      <Icon />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[16px] text-[rgba(29,29,31,0.5)] tracking-[-0.3125px]">050-0000000</p>
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute h-[48px] left-0 top-[24px] w-[384px]" data-name="Container">
      <PhoneInput />
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[72px] relative shrink-0 w-full" data-name="Container">
      <Label />
      <Container5 />
    </div>
  );
}

function Label1() {
  return (
    <div className="absolute content-stretch flex h-[15px] items-start left-[276.55px] top-[5.5px] w-[107.445px]" data-name="Label">
      <p className="font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] not-italic relative shrink-0 text-[#86868b] text-[13px] tracking-[-0.0762px]" dir="auto">
        קוד חברה (אופציונלי)
      </p>
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_182_148)" id="Icon">
          <path d={svgPaths.pda21400} id="Vector" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1be36900} id="Vector_2" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.pa8d100} id="Vector_3" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6.66667 4H9.33333" id="Vector_4" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6.66667 6.66667H9.33333" id="Vector_5" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6.66667 9.33333H9.33333" id="Vector_6" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6.66667 12H9.33333" id="Vector_7" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
        <defs>
          <clipPath id="clip0_182_148">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function TextInput() {
  return (
    <div className="absolute bg-[#f5f5f7] content-stretch flex h-[48px] items-center justify-between left-0 overflow-clip px-[16px] py-[12px] rounded-[14px] top-0 w-[384px]" data-name="Text Input">
      <Icon1 />
      <p className="font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[16px] text-[rgba(29,29,31,0.5)] tracking-[-0.3125px]" dir="auto">
        מספר מגרש
      </p>
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute h-[48px] left-0 top-[24px] w-[384px]" data-name="Container">
      <TextInput />
    </div>
  );
}

function Container6() {
  return (
    <div className="h-[72px] relative shrink-0 w-full" data-name="Container">
      <Label1 />
      <Container7 />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#7155ae] relative rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[139px] py-[12px] relative w-full">
          <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-white tracking-[-0.3125px]" dir="auto">
            שלח קוד אימות
          </p>
        </div>
      </div>
    </div>
  );
}

function Form() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[20px] h-[232px] items-start left-[32px] top-[248px] w-[384px]" data-name="Form">
      <Container4 />
      <Container6 />
      <Button />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.5px] left-[208.17px] not-italic text-[#86868b] text-[11px] text-center top-[0.5px] tracking-[0.0645px]">2026 Brosh Fintech Solutions</p>
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute bg-[#f5f5f7] content-stretch flex flex-col h-[49.5px] items-start left-0 pt-[17px] px-[16px] top-[512px] w-[448px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(210,210,215,0.3)] border-solid border-t inset-0 pointer-events-none" />
      <Paragraph />
    </div>
  );
}

function Container1() {
  return (
    <div className="bg-white h-[561.5px] relative rounded-[16px] shadow-[0px_8px_40px_0px_rgba(0,0,0,0.08)] shrink-0 w-[448px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Container2 />
        <Form />
        <Container8 />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="bg-[#f7f5f4] content-stretch flex h-[862px] items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Container1 />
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