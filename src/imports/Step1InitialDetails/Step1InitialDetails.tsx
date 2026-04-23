import svgPaths from "./svg-w11puvjxbz";
import imgStep1InitialDetails from "./0954f6c001fd3e200c642bcc960549d4d9de0eb3.png";
import imgButton from "./335e2fb78a034c7097d2db5d306bbba3003decde.png";

function Icon() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
        <g id="Icon">
          <path d={svgPaths.p2b89e180} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
          <path d={svgPaths.p7363180} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
          <path d="M6.5 1.625V8.125" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="relative rounded-[14px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 pointer-events-none rounded-[14px]">
        <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid max-w-none object-cover rounded-[14px] size-full" src={imgButton} />
        <div className="absolute bg-[#9d2ded] bg-clip-padding border-0 border-[transparent] border-solid inset-0 rounded-[14px]" />
      </div>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center px-[16px] py-[8px] relative size-full">
        <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" dir="auto">
          העלאת מסמכים עכשיו
        </p>
        <Icon />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#1d1d1f] text-[14px] tracking-[-0.1504px] whitespace-nowrap" dir="auto">
        השלמה אוטומטית עם AI
      </p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Paragraph">
      <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[19.5px] not-italic relative shrink-0 text-[#86868b] text-[12px] whitespace-nowrap" dir="auto">
        העלו מסמכים והמערכת תמשוך מהם מידע ותמלא את השדות עבורך, כדי להאיץ את הזנת הפרטים.
      </p>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-[563.188_0_0] flex-col gap-[2px] h-[42.5px] items-start min-w-px relative" data-name="Container">
      <Container1 />
      <Paragraph />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_598_92)" id="Icon">
          <path d={svgPaths.p24941500} id="Vector" stroke="var(--stroke-0, #9D2DED)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M16.6667 2.5V5.83333" id="Vector_2" stroke="var(--stroke-0, #9D2DED)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M18.3333 4.16667H15" id="Vector_3" stroke="var(--stroke-0, #9D2DED)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M3.33333 14.1667V15.8333" id="Vector_4" stroke="var(--stroke-0, #9D2DED)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M4.16667 15H2.5" id="Vector_5" stroke="var(--stroke-0, #9D2DED)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
        <defs>
          <clipPath id="clip0_598_92">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex items-center justify-center px-[12px] relative rounded-[14px] shrink-0 size-[44px]" data-name="Container">
      <Icon1 />
    </div>
  );
}

function Frame() {
  return (
    <div className="flex-[1_0_0] min-w-px relative">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[2px] items-center relative size-full">
        <Container />
        <Container2 />
      </div>
    </div>
  );
}

export default function Step1InitialDetails() {
  return (
    <div className="content-stretch flex gap-[16px] items-center px-[17px] py-px relative rounded-[16px] size-full" data-name="Step1InitialDetails">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgStep1InitialDetails} />
      <div aria-hidden="true" className="absolute border border-[rgba(175,82,222,0.2)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Button />
      <Frame />
    </div>
  );
}