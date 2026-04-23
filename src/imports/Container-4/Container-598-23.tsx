import svgPaths from "./svg-2o22tdqgxu";

function Icon() {
  return (
    <div className="relative shrink-0 size-[15px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
        <g clipPath="url(#clip0_598_34)" id="Icon">
          <path d={svgPaths.p23143900} id="Vector" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d={svgPaths.p2f5fe380} id="Vector_2" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d={svgPaths.p5b00d00} id="Vector_3" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M6.25 3.75H8.75" id="Vector_4" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M6.25 6.25H8.75" id="Vector_5" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M6.25 8.75H8.75" id="Vector_6" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M6.25 11.25H8.75" id="Vector_7" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
        <defs>
          <clipPath id="clip0_598_34">
            <rect fill="white" height="15" width="15" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="relative rounded-[50px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[3px] items-center px-[16px] py-[10px] relative size-full">
        <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[19.5px] not-italic relative shrink-0 text-[#86868b] text-[13px] text-center tracking-[-0.0762px] whitespace-nowrap" dir="auto">{`חברה בע"מ`}</p>
        <Icon />
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[15px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
        <g id="Icon">
          <path d={svgPaths.p3d7f5400} id="Vector" stroke="var(--stroke-0, #2457F5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M3.75 11.25H11.25" id="Vector_2" stroke="var(--stroke-0, #2457F5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M3.75 8.75H11.25" id="Vector_3" stroke="var(--stroke-0, #2457F5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d={svgPaths.p2f379a00} id="Vector_4" stroke="var(--stroke-0, #2457F5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-white relative rounded-[40px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center px-[20px] py-[10px] relative size-full">
        <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[19.5px] not-italic relative shrink-0 text-[#2457f5] text-[13px] text-center tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          אדם פרטי
        </p>
        <Icon1 />
      </div>
    </div>
  );
}

export default function Container() {
  return (
    <div className="bg-[#f5f5f7] content-stretch flex gap-[8px] items-center px-[4px] relative rounded-[34px] size-full" data-name="Container">
      <Button />
      <Button1 />
    </div>
  );
}