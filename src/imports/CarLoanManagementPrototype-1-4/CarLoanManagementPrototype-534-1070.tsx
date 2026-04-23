import svgPaths from "./svg-xk6yxoc8jx";
import imgImage from "./51c371c1edbcaedebe7320b4545b73d77c847af4.png";

function Icon() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
        <g id="Icon">
          <path d={svgPaths.p292d1580} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
          <path d="M10.2917 6.5H2.70833" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#1250ff] h-[34px] relative rounded-[12px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center justify-end px-[16px] relative size-full">
        <Icon />
        <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" dir="auto">
          חזור לשלב פרטים בסיסיים
        </p>
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_534_1076)" id="Icon">
          <path d={svgPaths.pc012c00} id="Vector" stroke="var(--stroke-0, #1250FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M7 9.33333V7" id="Vector_2" stroke="var(--stroke-0, #1250FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M7 4.66667H7.00583" id="Vector_3" stroke="var(--stroke-0, #1250FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
        <defs>
          <clipPath id="clip0_534_1076">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[19.5px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center justify-end relative size-full">
        <p className="font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[19.5px] not-italic relative shrink-0 text-[#1250ff] text-[13px] tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          אתה צופה בשלב קודם — ניתן לערוך ולחזור
        </p>
        <Icon1 />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="bg-gradient-to-l from-[#eae8ff] relative rounded-[16px] shrink-0 to-[#f5f5ff] w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#ccd9ff] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_4px_0px_rgba(175,82,222,0.06)]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[17px] relative size-full">
          <Button />
          <Container4 />
        </div>
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Heading 1">
      <p className="font-['Fb_Cackau:Bold',sans-serif] leading-[39px] not-italic relative shrink-0 text-[#1d1d1f] text-[26px] text-right tracking-[-0.4342px] whitespace-nowrap" dir="auto">
        בחירת רכב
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
    <div className="content-stretch flex flex-col h-[65.5px] items-end justify-center relative shrink-0 w-full" data-name="Step0VehicleSelection">
      <Heading />
      <Paragraph />
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Icon">
          <path d="M3.75 9H14.25" id="Vector" stroke="var(--stroke-0, #1250FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M9 3.75V14.25" id="Vector_2" stroke="var(--stroke-0, #1250FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function SlotClone() {
  return (
    <div className="bg-white content-stretch flex gap-[13px] h-[45px] items-center px-[26px] py-[7px] relative rounded-[14px] shrink-0" data-name="SlotClone">
      <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[19.5px] not-italic relative shrink-0 text-[#1250ff] text-[13px] text-center tracking-[-0.0762px] whitespace-nowrap" dir="auto">
        הוסף רכב
      </p>
      <Icon2 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p107a080} id="Vector" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M14 14L11.1333 11.1333" id="Vector_2" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function TextInput() {
  return (
    <div className="flex-[1_0_0] h-[45px] min-h-px min-w-px relative rounded-[23px]" data-name="Text Input">
      <div className="flex flex-row items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[16px] items-center justify-end px-[12px] relative size-full">
          <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[19.5px] not-italic relative shrink-0 text-[#86868b] text-[13px] text-center tracking-[-0.0762px] whitespace-nowrap" dir="auto">
            חיפוש לפי מספר רישוי או דגם...
          </p>
          <Icon3 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[23px]" />
    </div>
  );
}

function Frame() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="content-stretch flex gap-[10px] items-start p-[10px] relative size-full">
        <SlotClone />
        <TextInput />
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="absolute left-[110.36px] size-[15px] top-[12.25px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
        <g clipPath="url(#clip0_496_3405)" id="Icon">
          <path d={svgPaths.p23143900} id="Vector" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d={svgPaths.p2f5fe380} id="Vector_2" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d={svgPaths.p5b00d00} id="Vector_3" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M6.25 3.75H8.75" id="Vector_4" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M6.25 6.25H8.75" id="Vector_5" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M6.25 8.75H8.75" id="Vector_6" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M6.25 11.25H8.75" id="Vector_7" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
        <defs>
          <clipPath id="clip0_496_3405">
            <rect fill="white" height="15" width="15" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="flex-[1_0_0] h-[39.5px] min-h-px min-w-px relative rounded-[50px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon4 />
        <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[19.5px] left-[61.5px] not-italic text-[#86868b] text-[13px] text-center top-[10px] tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          רכבים מיבואנים
        </p>
      </div>
    </div>
  );
}

function Icon5() {
  return (
    <div className="absolute left-[85.77px] size-[15px] top-[12.25px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
        <g id="Icon">
          <path d={svgPaths.p3d7f5400} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M3.75 11.25H11.25" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M3.75 8.75H11.25" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d={svgPaths.p2f379a00} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-black h-[39.5px] relative rounded-[40px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)] shrink-0 w-[120.766px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon5 />
        <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[19.5px] left-[49.5px] not-italic text-[13px] text-center text-white top-[10px] tracking-[-0.0762px] whitespace-nowrap" dir="auto">
          רכבי מגרש
        </p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="bg-[#f5f5f7] content-stretch flex gap-[8px] h-[47.5px] items-center px-[4px] relative rounded-[34px] shrink-0 w-[282.125px]" data-name="Container">
      <Button1 />
      <Button2 />
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Frame />
      <Container6 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full">
      <Container5 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start p-[12px] relative size-full">
        <Frame3 />
      </div>
    </div>
  );
}

function HeaderCell() {
  return (
    <div className="absolute h-[49px] left-[743.64px] top-0 w-[86.359px]" data-name="Header Cell">
      <p className="-translate-x-full absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] left-[62.38px] not-italic text-[#86868b] text-[11px] text-right top-[16px] tracking-[0.3395px] uppercase whitespace-nowrap" dir="auto">
        בחירה
      </p>
    </div>
  );
}

function HeaderCell1() {
  return (
    <div className="absolute h-[49px] left-[557.91px] top-0 w-[185.734px]" data-name="Header Cell">
      <p className="-translate-x-full absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] left-[162.11px] not-italic text-[#86868b] text-[11px] text-right top-[16px] tracking-[0.3395px] uppercase whitespace-nowrap" dir="auto">
        דגם
      </p>
    </div>
  );
}

function HeaderCell2() {
  return (
    <div className="absolute h-[49px] left-[466.3px] top-0 w-[91.609px]" data-name="Header Cell">
      <p className="-translate-x-full absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] left-[67.91px] not-italic text-[#86868b] text-[11px] text-right top-[16px] tracking-[0.3395px] uppercase whitespace-nowrap" dir="auto">
        שנה
      </p>
    </div>
  );
}

function HeaderCell3() {
  return (
    <div className="absolute h-[49px] left-[335.11px] top-0 w-[131.188px]" data-name="Header Cell">
      <p className="-translate-x-full absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] left-[107.2px] not-italic text-[#86868b] text-[11px] text-right top-[16px] tracking-[0.3395px] uppercase whitespace-nowrap" dir="auto">
        רישוי
      </p>
    </div>
  );
}

function HeaderCell4() {
  return (
    <div className="absolute h-[49px] left-[236.44px] top-0 w-[98.672px]" data-name="Header Cell">
      <p className="-translate-x-full absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] left-[75.06px] not-italic text-[#86868b] text-[11px] text-right top-[16px] tracking-[0.3395px] uppercase whitespace-nowrap" dir="auto">
        ק״מ
      </p>
    </div>
  );
}

function HeaderCell5() {
  return (
    <div className="absolute h-[49px] left-[104.92px] top-0 w-[131.516px]" data-name="Header Cell">
      <p className="-translate-x-full absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] left-[107.97px] not-italic text-[#86868b] text-[11px] text-right top-[16px] tracking-[0.3395px] uppercase whitespace-nowrap" dir="auto">
        מחיר
      </p>
    </div>
  );
}

function HeaderCell6() {
  return (
    <div className="absolute h-[49px] left-0 top-0 w-[104.922px]" data-name="Header Cell">
      <p className="-translate-x-full absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] left-[81.27px] not-italic text-[#86868b] text-[11px] text-right top-[16px] tracking-[0.3395px] uppercase whitespace-nowrap" dir="auto">
        סטטוס
      </p>
    </div>
  );
}

function TableRow() {
  return (
    <div className="absolute bg-[#fafaf9] border-[#f5f5f7] border-b border-solid h-[49px] left-0 top-0 w-[830px]" data-name="Table Row">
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
    <div className="h-[49px] relative shrink-0 w-[830px]" data-name="Table Header">
      <TableRow />
    </div>
  );
}

function Text() {
  return (
    <div className="absolute bg-[#fafaf9] border border-[#e7e5e4] border-solid h-[26.5px] left-[37.44px] rounded-[10px] top-[23.25px] w-[43.484px]" data-name="Text">
      <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] left-[12px] not-italic text-[#57534d] text-[11px] top-[4px] tracking-[0.0645px] whitespace-nowrap" dir="auto">
        זמין
      </p>
    </div>
  );
}

function TableCell() {
  return (
    <div className="h-[72px] relative shrink-0 w-[104.922px]" data-name="Table Cell">
      <Text />
    </div>
  );
}

function TableCell1() {
  return (
    <div className="h-[72px] relative shrink-0 w-[131.516px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[22.5px] left-[37.45px] not-italic text-[#1d1d1f] text-[15px] top-[24px] tracking-[-0.2344px] whitespace-nowrap">₪125,000</p>
    </div>
  );
}

function TableCell2() {
  return (
    <div className="h-[72px] relative shrink-0 w-[98.672px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-[33.58px] not-italic text-[#86868b] text-[13px] top-[26px] tracking-[-0.0762px] whitespace-nowrap">15,000</p>
    </div>
  );
}

function TableCell3() {
  return (
    <div className="h-[72px] relative shrink-0 w-[131.188px]" data-name="Table Cell">
      <p className="absolute font-['Menlo:Regular',sans-serif] leading-[19.5px] left-[36.73px] not-italic text-[#86868b] text-[13px] top-[27px] whitespace-nowrap">12-345-67</p>
    </div>
  );
}

function TableCell4() {
  return (
    <div className="h-[72px] relative shrink-0 w-[91.609px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[21px] left-[33.23px] not-italic text-[#1d1d1f] text-[14px] top-[25px] tracking-[-0.1504px] whitespace-nowrap">2022</p>
    </div>
  );
}

function Container9() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[21px] left-0 not-italic text-[#1d1d1f] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap" dir="auto">
        טויוטה קורולה
      </p>
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[41.33px] not-italic text-[#86868b] text-[12px] top-0 whitespace-nowrap">GLI 1.6</p>
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute content-stretch flex flex-col h-[39px] items-start left-[18.03px] top-0 w-[79.703px]" data-name="Container">
      <Container9 />
      <Container10 />
    </div>
  );
}

function Image() {
  return (
    <div className="h-[130px] relative shrink-0 w-full" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
    </div>
  );
}

function CarBrandLogo() {
  return (
    <div className="absolute bg-white left-[109.73px] rounded-[10px] size-[28px] top-[5.5px]" data-name="CarBrandLogo">
      <div className="content-stretch flex flex-col items-start overflow-clip pb-px pt-[-103px] px-[-168px] relative rounded-[inherit] size-full">
        <Image />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(229,229,234,0.6)] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute h-[39px] left-[24px] top-[16.5px] w-[137.734px]" data-name="Container">
      <Container8 />
      <CarBrandLogo />
    </div>
  );
}

function TableCell5() {
  return (
    <div className="h-[72px] relative shrink-0 w-[185.734px]" data-name="Table Cell">
      <Container7 />
    </div>
  );
}

function Container11() {
  return <div className="absolute bg-white border-2 border-[#d2d2d7] border-solid left-[42.36px] rounded-[33554400px] size-[20px] top-[26px]" data-name="Container" />;
}

function TableCell6() {
  return (
    <div className="h-[72px] relative shrink-0 w-[86.359px]" data-name="Table Cell">
      <Container11 />
    </div>
  );
}

function TableRow1() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Table Row">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-b border-solid inset-0 pointer-events-none" />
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

function Text1() {
  return (
    <div className="absolute bg-[#ecfdf5] border border-[#a4f4cf] border-solid h-[26.5px] left-[34.23px] rounded-[10px] top-[23.25px] w-[46.688px]" data-name="Text">
      <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] left-[12px] not-italic text-[#007a55] text-[11px] top-[4px] tracking-[0.0645px] whitespace-nowrap" dir="auto">
        חדש
      </p>
    </div>
  );
}

function TableCell7() {
  return (
    <div className="h-[72px] relative shrink-0 w-[104.922px]" data-name="Table Cell">
      <Text1 />
    </div>
  );
}

function TableCell8() {
  return (
    <div className="h-[72px] relative shrink-0 w-[131.516px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[22.5px] left-[36.77px] not-italic text-[#1d1d1f] text-[15px] top-[24px] tracking-[-0.2344px] whitespace-nowrap">₪185,000</p>
    </div>
  );
}

function TableCell9() {
  return (
    <div className="h-[72px] relative shrink-0 w-[98.672px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-[63.38px] not-italic text-[#86868b] text-[13px] top-[26px] tracking-[-0.0762px] whitespace-nowrap">—</p>
    </div>
  );
}

function TableCell10() {
  return (
    <div className="h-[72px] relative shrink-0 w-[131.188px]" data-name="Table Cell">
      <p className="absolute font-['Menlo:Regular',sans-serif] leading-[19.5px] left-[36.73px] not-italic text-[#86868b] text-[13px] top-[27px] whitespace-nowrap">23-456-78</p>
    </div>
  );
}

function TableCell11() {
  return (
    <div className="h-[72px] relative shrink-0 w-[91.609px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[21px] left-[32.89px] not-italic text-[#1d1d1f] text-[14px] top-[25px] tracking-[-0.1504px] whitespace-nowrap">2023</p>
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[21px] left-0 not-italic text-[#1d1d1f] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap" dir="auto">
        מאזדה CX-5
      </p>
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[38.77px] not-italic text-[#86868b] text-[12px] top-0 whitespace-nowrap">Luxury</p>
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute content-stretch flex flex-col h-[39px] items-start left-[20.7px] top-0 w-[77.031px]" data-name="Container">
      <Container14 />
      <Container15 />
    </div>
  );
}

function Image1() {
  return (
    <div className="h-[130px] relative shrink-0 w-full" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
    </div>
  );
}

function CarBrandLogo1() {
  return (
    <div className="absolute bg-white left-[109.73px] rounded-[10px] size-[28px] top-[5.5px]" data-name="CarBrandLogo">
      <div className="content-stretch flex flex-col items-start overflow-clip pb-px pl-[-116px] pr-[-220px] pt-[-51px] relative rounded-[inherit] size-full">
        <Image1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(229,229,234,0.6)] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute h-[39px] left-[24px] top-[16.5px] w-[137.734px]" data-name="Container">
      <Container13 />
      <CarBrandLogo1 />
    </div>
  );
}

function TableCell12() {
  return (
    <div className="h-[72px] relative shrink-0 w-[185.734px]" data-name="Table Cell">
      <Container12 />
    </div>
  );
}

function Container16() {
  return <div className="absolute bg-white border-2 border-[#d2d2d7] border-solid left-[42.36px] rounded-[33554400px] size-[20px] top-[26px]" data-name="Container" />;
}

function TableCell13() {
  return (
    <div className="h-[72px] relative shrink-0 w-[86.359px]" data-name="Table Cell">
      <Container16 />
    </div>
  );
}

function TableRow2() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Table Row">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-b border-solid inset-0 pointer-events-none" />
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

function Text2() {
  return (
    <div className="absolute bg-[#fafaf9] border border-[#e7e5e4] border-solid h-[26.5px] left-[37.44px] rounded-[10px] top-[23.25px] w-[43.484px]" data-name="Text">
      <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] left-[12px] not-italic text-[#57534d] text-[11px] top-[4px] tracking-[0.0645px] whitespace-nowrap" dir="auto">
        זמין
      </p>
    </div>
  );
}

function TableCell14() {
  return (
    <div className="h-[72px] relative shrink-0 w-[104.922px]" data-name="Table Cell">
      <Text2 />
    </div>
  );
}

function TableCell15() {
  return (
    <div className="h-[72px] relative shrink-0 w-[131.516px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[22.5px] left-[37.45px] not-italic text-[#1d1d1f] text-[15px] top-[24px] tracking-[-0.2344px] whitespace-nowrap">₪140,000</p>
    </div>
  );
}

function TableCell16() {
  return (
    <div className="h-[72px] relative shrink-0 w-[98.672px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-[33.58px] not-italic text-[#86868b] text-[13px] top-[26px] tracking-[-0.0762px] whitespace-nowrap">25,000</p>
    </div>
  );
}

function TableCell17() {
  return (
    <div className="h-[72px] relative shrink-0 w-[131.188px]" data-name="Table Cell">
      <p className="absolute font-['Menlo:Regular',sans-serif] leading-[19.5px] left-[36.73px] not-italic text-[#86868b] text-[13px] top-[27px] whitespace-nowrap">34-567-89</p>
    </div>
  );
}

function TableCell18() {
  return (
    <div className="h-[72px] relative shrink-0 w-[91.609px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[21px] left-[33.23px] not-italic text-[#1d1d1f] text-[14px] top-[25px] tracking-[-0.1504px] whitespace-nowrap">2021</p>
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[21px] left-0 not-italic text-[#1d1d1f] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap" dir="auto">
        הונדה סיוויק
      </p>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[41.33px] not-italic text-[#86868b] text-[12px] top-0 whitespace-nowrap">EX 1.5T</p>
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute content-stretch flex flex-col h-[39px] items-start left-[18.03px] top-0 w-[79.703px]" data-name="Container">
      <Container19 />
      <Container20 />
    </div>
  );
}

function Image2() {
  return (
    <div className="h-[130px] relative shrink-0 w-full" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
    </div>
  );
}

function CarBrandLogo2() {
  return (
    <div className="absolute bg-white left-[109.73px] rounded-[10px] size-[28px] top-[5.5px]" data-name="CarBrandLogo">
      <div className="content-stretch flex flex-col items-start overflow-clip pb-px pt-[-103px] px-[-168px] relative rounded-[inherit] size-full">
        <Image2 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(229,229,234,0.6)] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Container17() {
  return (
    <div className="absolute h-[39px] left-[24px] top-[16.5px] w-[137.734px]" data-name="Container">
      <Container18 />
      <CarBrandLogo2 />
    </div>
  );
}

function TableCell19() {
  return (
    <div className="h-[72px] relative shrink-0 w-[185.734px]" data-name="Table Cell">
      <Container17 />
    </div>
  );
}

function Container21() {
  return <div className="absolute bg-white border-2 border-[#d2d2d7] border-solid left-[42.36px] rounded-[33554400px] size-[20px] top-[26px]" data-name="Container" />;
}

function TableCell20() {
  return (
    <div className="h-[72px] relative shrink-0 w-[86.359px]" data-name="Table Cell">
      <Container21 />
    </div>
  );
}

function TableRow3() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Table Row">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-b border-solid inset-0 pointer-events-none" />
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

function Text3() {
  return (
    <div className="absolute bg-[#ecfdf5] content-stretch flex items-center justify-center left-[34.23px] px-[12px] py-[5px] rounded-[10px] top-[23.25px]" data-name="Text">
      <div aria-hidden="true" className="absolute border border-[#a4f4cf] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] not-italic relative shrink-0 text-[#007a55] text-[11px] tracking-[0.0645px] whitespace-nowrap" dir="auto">
        בשימוש
      </p>
    </div>
  );
}

function TableCell21() {
  return (
    <div className="h-[72px] relative shrink-0 w-[104.922px]" data-name="Table Cell">
      <Text3 />
    </div>
  );
}

function TableCell22() {
  return (
    <div className="h-[72px] relative shrink-0 w-[131.516px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[22.5px] left-[36.77px] not-italic text-[#1d1d1f] text-[15px] top-[24px] tracking-[-0.2344px] whitespace-nowrap">₪95,000</p>
    </div>
  );
}

function TableCell23() {
  return (
    <div className="h-[72px] relative shrink-0 w-[98.672px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-[63.38px] not-italic text-[#86868b] text-[13px] top-[26px] tracking-[-0.0762px] whitespace-nowrap">40,000</p>
    </div>
  );
}

function TableCell24() {
  return (
    <div className="h-[72px] relative shrink-0 w-[131.188px]" data-name="Table Cell">
      <p className="absolute font-['Menlo:Regular',sans-serif] leading-[19.5px] left-[36.73px] not-italic text-[#86868b] text-[13px] top-[27px] whitespace-nowrap">45-678-90</p>
    </div>
  );
}

function TableCell25() {
  return (
    <div className="h-[72px] relative shrink-0 w-[91.609px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[21px] left-[32.89px] not-italic text-[#1d1d1f] text-[14px] top-[25px] tracking-[-0.1504px] whitespace-nowrap">2019</p>
    </div>
  );
}

function Container24() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[21px] left-0 not-italic text-[#1d1d1f] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap" dir="auto">
        פורד פוקוס
      </p>
    </div>
  );
}

function Container25() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[38.77px] not-italic text-[#86868b] text-[12px] top-0 whitespace-nowrap">Titanium</p>
    </div>
  );
}

function Container23() {
  return (
    <div className="absolute content-stretch flex flex-col h-[39px] items-start left-[20.7px] top-0 w-[77.031px]" data-name="Container">
      <Container24 />
      <Container25 />
    </div>
  );
}

function Image3() {
  return (
    <div className="h-[130px] relative shrink-0 w-full" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
    </div>
  );
}

function CarBrandLogo3() {
  return (
    <div className="absolute bg-white left-[109.73px] rounded-[10px] size-[28px] top-[5.5px]" data-name="CarBrandLogo">
      <div className="content-stretch flex flex-col items-start overflow-clip pb-px pl-[-116px] pr-[-220px] pt-[-51px] relative rounded-[inherit] size-full">
        <Image3 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(229,229,234,0.6)] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Container22() {
  return (
    <div className="absolute h-[39px] left-[24px] top-[16.5px] w-[137.734px]" data-name="Container">
      <Container23 />
      <CarBrandLogo3 />
    </div>
  );
}

function TableCell26() {
  return (
    <div className="h-[72px] relative shrink-0 w-[185.734px]" data-name="Table Cell">
      <Container22 />
    </div>
  );
}

function Container26() {
  return <div className="absolute bg-white border-2 border-[#d2d2d7] border-solid left-[42.36px] rounded-[33554400px] size-[20px] top-[26px]" data-name="Container" />;
}

function TableCell27() {
  return (
    <div className="h-[72px] relative shrink-0 w-[86.359px]" data-name="Table Cell">
      <Container26 />
    </div>
  );
}

function TableRow4() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Table Row">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-b border-solid inset-0 pointer-events-none" />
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

function Text4() {
  return (
    <div className="absolute bg-[#fafaf9] border border-[#e7e5e4] border-solid h-[26.5px] left-[37.44px] rounded-[10px] top-[23.25px] w-[43.484px]" data-name="Text">
      <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] left-[12px] not-italic text-[#57534d] text-[11px] top-[4px] tracking-[0.0645px] whitespace-nowrap" dir="auto">
        חדש
      </p>
    </div>
  );
}

function TableCell28() {
  return (
    <div className="h-[72px] relative shrink-0 w-[104.922px]" data-name="Table Cell">
      <Text4 />
    </div>
  );
}

function TableCell29() {
  return (
    <div className="h-[72px] relative shrink-0 w-[131.516px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[22.5px] left-[37.45px] not-italic text-[#1d1d1f] text-[15px] top-[24px] tracking-[-0.2344px] whitespace-nowrap">₪170,000</p>
    </div>
  );
}

function TableCell30() {
  return (
    <div className="h-[72px] relative shrink-0 w-[98.672px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-[33.58px] not-italic text-[#86868b] text-[13px] top-[26px] tracking-[-0.0762px] whitespace-nowrap">—</p>
    </div>
  );
}

function TableCell31() {
  return (
    <div className="h-[72px] relative shrink-0 w-[131.188px]" data-name="Table Cell">
      <p className="absolute font-['Menlo:Regular',sans-serif] leading-[19.5px] left-[36.73px] not-italic text-[#86868b] text-[13px] top-[27px] whitespace-nowrap">56-789-01</p>
    </div>
  );
}

function TableCell32() {
  return (
    <div className="h-[72px] relative shrink-0 w-[91.609px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[21px] left-[33.23px] not-italic text-[#1d1d1f] text-[14px] top-[25px] tracking-[-0.1504px] whitespace-nowrap">2023</p>
    </div>
  );
}

function Container29() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[21px] left-0 not-italic text-[#1d1d1f] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap" dir="auto">
        יונדאי איוניק
      </p>
    </div>
  );
}

function Container30() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[41.33px] not-italic text-[#86868b] text-[12px] top-0 whitespace-nowrap">Prime</p>
    </div>
  );
}

function Container28() {
  return (
    <div className="absolute content-stretch flex flex-col h-[39px] items-start left-[18.03px] top-0 w-[79.703px]" data-name="Container">
      <Container29 />
      <Container30 />
    </div>
  );
}

function Image4() {
  return (
    <div className="h-[130px] relative shrink-0 w-full" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
    </div>
  );
}

function CarBrandLogo4() {
  return (
    <div className="absolute bg-white left-[109.73px] rounded-[10px] size-[28px] top-[5.5px]" data-name="CarBrandLogo">
      <div className="content-stretch flex flex-col items-start overflow-clip pb-px pt-[-103px] px-[-168px] relative rounded-[inherit] size-full">
        <Image4 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(229,229,234,0.6)] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Container27() {
  return (
    <div className="absolute h-[39px] left-[24px] top-[16.5px] w-[137.734px]" data-name="Container">
      <Container28 />
      <CarBrandLogo4 />
    </div>
  );
}

function TableCell33() {
  return (
    <div className="h-[72px] relative shrink-0 w-[185.734px]" data-name="Table Cell">
      <Container27 />
    </div>
  );
}

function Container31() {
  return <div className="absolute bg-white border-2 border-[#d2d2d7] border-solid left-[42.36px] rounded-[33554400px] size-[20px] top-[26px]" data-name="Container" />;
}

function TableCell34() {
  return (
    <div className="h-[72px] relative shrink-0 w-[86.359px]" data-name="Table Cell">
      <Container31 />
    </div>
  );
}

function TableRow5() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Table Row">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-b border-solid inset-0 pointer-events-none" />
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

function Text5() {
  return (
    <div className="absolute bg-[#ecfdf5] border border-[#a4f4cf] border-solid h-[26.5px] left-[34.23px] rounded-[10px] top-[23.25px] w-[46.688px]" data-name="Text">
      <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] left-[12px] not-italic text-[#007a55] text-[11px] top-[4px] tracking-[0.0645px] whitespace-nowrap" dir="auto">
        זמין
      </p>
    </div>
  );
}

function TableCell35() {
  return (
    <div className="h-[72px] relative shrink-0 w-[104.922px]" data-name="Table Cell">
      <Text5 />
    </div>
  );
}

function TableCell36() {
  return (
    <div className="h-[72px] relative shrink-0 w-[131.516px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[22.5px] left-[36.77px] not-italic text-[#1d1d1f] text-[15px] top-[24px] tracking-[-0.2344px] whitespace-nowrap">₪110,000</p>
    </div>
  );
}

function TableCell37() {
  return (
    <div className="h-[72px] relative shrink-0 w-[98.672px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-[63.38px] not-italic text-[#86868b] text-[13px] top-[26px] tracking-[-0.0762px] whitespace-nowrap">30,000</p>
    </div>
  );
}

function TableCell38() {
  return (
    <div className="h-[72px] relative shrink-0 w-[131.188px]" data-name="Table Cell">
      <p className="absolute font-['Menlo:Regular',sans-serif] leading-[19.5px] left-[36.73px] not-italic text-[#86868b] text-[13px] top-[27px] whitespace-nowrap">67-890-12</p>
    </div>
  );
}

function TableCell39() {
  return (
    <div className="h-[72px] relative shrink-0 w-[91.609px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[21px] left-[32.89px] not-italic text-[#1d1d1f] text-[14px] top-[25px] tracking-[-0.1504px] whitespace-nowrap">2020</p>
    </div>
  );
}

function Container34() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[21px] left-0 not-italic text-[#1d1d1f] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap" dir="auto">
        סקודה אוקטביה
      </p>
    </div>
  );
}

function Container35() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[38.77px] not-italic text-[#86868b] text-[12px] top-0 whitespace-nowrap">Ambition</p>
    </div>
  );
}

function Container33() {
  return (
    <div className="absolute content-stretch flex flex-col h-[39px] items-start left-[20.7px] top-0 w-[77.031px]" data-name="Container">
      <Container34 />
      <Container35 />
    </div>
  );
}

function Image5() {
  return (
    <div className="h-[130px] relative shrink-0 w-full" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
    </div>
  );
}

function CarBrandLogo5() {
  return (
    <div className="absolute bg-white left-[109.73px] rounded-[10px] size-[28px] top-[5.5px]" data-name="CarBrandLogo">
      <div className="content-stretch flex flex-col items-start overflow-clip pb-px pl-[-116px] pr-[-220px] pt-[-51px] relative rounded-[inherit] size-full">
        <Image5 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(229,229,234,0.6)] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Container32() {
  return (
    <div className="absolute h-[39px] left-[24px] top-[16.5px] w-[137.734px]" data-name="Container">
      <Container33 />
      <CarBrandLogo5 />
    </div>
  );
}

function TableCell40() {
  return (
    <div className="h-[72px] relative shrink-0 w-[185.734px]" data-name="Table Cell">
      <Container32 />
    </div>
  );
}

function Container36() {
  return <div className="absolute bg-white border-2 border-[#d2d2d7] border-solid left-[42.36px] rounded-[33554400px] size-[20px] top-[26px]" data-name="Container" />;
}

function TableCell41() {
  return (
    <div className="h-[72px] relative shrink-0 w-[86.359px]" data-name="Table Cell">
      <Container36 />
    </div>
  );
}

function TableRow6() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Table Row">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-b border-solid inset-0 pointer-events-none" />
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
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Table Body">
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
    <div className="content-stretch flex flex-col items-end overflow-clip relative shrink-0 w-full" data-name="Table">
      <TableHeader />
      <TableBody />
    </div>
  );
}

function Step0VehicleSelection1() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[16px] items-end relative rounded-[16px] shrink-0 w-full" data-name="Step0VehicleSelection">
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Frame4 />
      <Table />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p203476e0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M12.6667 8H3.33333" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[#1250ff] h-[48px] relative rounded-[12px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center justify-end px-[16px] relative size-full">
        <Icon6 />
        <p className="font-['Heebo:Medium',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[13px] text-center text-white whitespace-nowrap" dir="auto">
          המשך לפרטים
        </p>
      </div>
    </div>
  );
}

function Step0VehicleSelection2() {
  return (
    <div className="content-stretch flex h-[68px] items-center justify-between relative shrink-0 w-full" data-name="Step0VehicleSelection">
      <Button3 />
    </div>
  );
}

function Container2() {
  return (
    <div className="relative shrink-0 w-[832px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative size-full">
        <Container3 />
        <Step0VehicleSelection />
        <Step0VehicleSelection1 />
        <Step0VehicleSelection2 />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="bg-white flex-[1647_0_0] h-[993px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center overflow-clip pt-[24px] relative rounded-[inherit] size-full">
        <Container2 />
      </div>
    </div>
  );
}

function ManualFormView() {
  return (
    <div className="bg-[#f7f5f4] content-stretch flex flex-[1_0_0] h-[993px] items-center justify-center min-h-px min-w-px overflow-clip relative" data-name="ManualFormView">
      <Container1 />
    </div>
  );
}

function MainContent1() {
  return (
    <div className="bg-[#f7f5f4] content-stretch flex flex-[1_0_0] items-center justify-center min-h-px min-w-px overflow-clip relative" data-name="Main Content">
      <ManualFormView />
    </div>
  );
}

function Text6() {
  return <div className="bg-[#c7c7cc] rounded-[33554400px] shrink-0 size-[6px]" data-name="Text" />;
}

function StatusBadge() {
  return (
    <div className="bg-[#f5f5f7] content-stretch flex gap-[5px] items-center px-[10px] py-[2px] relative rounded-[33554400px] shrink-0" data-name="StatusBadge">
      <p className="font-['Heebo:Medium',sans-serif] leading-[16.5px] not-italic relative shrink-0 text-[#86868b] text-[11px] text-right whitespace-nowrap" dir="auto">
        טיוטה
      </p>
      <Text6 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="relative shrink-0" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center justify-center relative size-full">
        <StatusBadge />
        <p className="font-['Fb_Cackau:Bold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#2c2c2c] text-[20px] whitespace-nowrap" dir="auto">
          בקשה חדשה
        </p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex gap-[12px] h-[25.5px] items-center justify-end relative shrink-0 w-full" data-name="Container">
      <Heading1 />
    </div>
  );
}

function Container37() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[24px] py-[20px] relative size-full">
        <Container38 />
      </div>
    </div>
  );
}

function Button4() {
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

function Icon7() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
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

function Button5() {
  return (
    <div className="bg-[#1250ff] relative rounded-[33554400px] shadow-[0px_0px_0px_0px_rgba(2,169,92,0.12)] shrink-0 size-[28px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[5.5px] relative size-full">
        <Icon7 />
      </div>
    </div>
  );
}

function Container43() {
  return <div className="bg-[#e5e5ea] flex-[17_0_0] min-h-px min-w-px rounded-[33554400px] w-[2px]" data-name="Container" />;
}

function Container42() {
  return (
    <div className="h-[50px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[5px] relative size-full">
        <Button5 />
        <Container43 />
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-start relative size-full">
        <Button4 />
        <Container42 />
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="flex-[227_0_0] min-h-px min-w-px relative" data-name="Button">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-end px-[12px] py-[7px] relative size-full">
          <p className="font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[13px] not-italic relative shrink-0 text-[#c7c7cc] text-[13px] text-right tracking-[-0.0762px] whitespace-nowrap" dir="auto">
            פרטים בסיסיים
          </p>
        </div>
      </div>
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
        <g id="Icon">
          <path d={svgPaths.p2d2c4280} id="Vector" stroke="var(--stroke-0, #C7C7CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.975" />
          <path d={svgPaths.p27d6f100} id="Vector_2" stroke="var(--stroke-0, #C7C7CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.975" />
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
        <Icon8 />
      </div>
    </div>
  );
}

function Container46() {
  return <div className="bg-[#e5e5ea] flex-[17_0_0] min-h-px min-w-px rounded-[33554400px] w-[2px]" data-name="Container" />;
}

function Container45() {
  return (
    <div className="h-[45px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Button7 />
        <Container46 />
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="h-[45px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-start relative size-full">
        <Button6 />
        <Container45 />
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="flex-[227_0_0] min-h-px min-w-px relative" data-name="Button">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-end px-[12px] py-[7px] relative size-full">
          <p className="font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[13px] not-italic relative shrink-0 text-[#c7c7cc] text-[13px] text-right tracking-[-0.0762px] whitespace-nowrap" dir="auto">
            השלמת פרטים
          </p>
        </div>
      </div>
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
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

function Button9() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[28px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[7.5px] py-[2px] relative size-full">
        <Icon9 />
      </div>
    </div>
  );
}

function Container49() {
  return <div className="bg-[#e5e5ea] flex-[17_0_0] min-h-px min-w-px rounded-[33554400px] w-[2px]" data-name="Container" />;
}

function Container48() {
  return (
    <div className="h-[45px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Button9 />
        <Container49 />
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="h-[45px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-start relative size-full">
        <Button8 />
        <Container48 />
      </div>
    </div>
  );
}

function Button10() {
  return (
    <div className="flex-[227_0_0] min-h-px min-w-px relative" data-name="Button">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-end px-[12px] py-[7px] relative size-full">
          <p className="font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[13px] not-italic relative shrink-0 text-[#c7c7cc] text-[13px] text-right tracking-[-0.0762px] whitespace-nowrap" dir="auto">
            בחירת מסלול
          </p>
        </div>
      </div>
    </div>
  );
}

function Icon10() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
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

function Button11() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[28px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[7.5px] py-[2px] relative size-full">
        <Icon10 />
      </div>
    </div>
  );
}

function Container52() {
  return <div className="bg-[#e5e5ea] flex-[17_0_0] min-h-px min-w-px rounded-[33554400px] w-[2px]" data-name="Container" />;
}

function Container51() {
  return (
    <div className="h-[45px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Button11 />
        <Container52 />
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="h-[45px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-start relative size-full">
        <Button10 />
        <Container51 />
      </div>
    </div>
  );
}

function Button12() {
  return (
    <div className="flex-[227_0_0] min-h-px min-w-px relative" data-name="Button">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-end px-[12px] py-[7px] relative size-full">
          <p className="font-['Inter:Medium','Arimo:Regular',sans-serif] font-medium leading-[13px] not-italic relative shrink-0 text-[#c7c7cc] text-[13px] text-right tracking-[-0.0762px] whitespace-nowrap" dir="auto">
            מסמכים וחתימה
          </p>
        </div>
      </div>
    </div>
  );
}

function Icon11() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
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

function Button13() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[28px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[7.5px] py-[2px] relative size-full">
        <Icon11 />
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="h-[45px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Button13 />
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-start relative size-full">
        <Button12 />
        <Container54 />
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col h-[225px] items-start relative shrink-0 w-full" data-name="Container">
      <Container41 />
      <Container44 />
      <Container47 />
      <Container50 />
      <Container53 />
    </div>
  );
}

function Container39() {
  return (
    <div className="flex-[934.5_0_0] min-h-px min-w-px relative w-full" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[16px] px-[16px] relative size-full">
          <Container40 />
        </div>
      </div>
    </div>
  );
}

function LoanSidebar() {
  return (
    <div className="bg-white content-stretch flex flex-col h-[993px] items-start overflow-clip relative shrink-0 w-full" data-name="LoanSidebar">
      <Container37 />
      <Container39 />
    </div>
  );
}

function Sidebar({ className }: { className?: string }) {
  return (
    <div className={className || "bg-white content-stretch flex flex-col h-[993px] items-start pl-px relative shrink-0 w-[241px]"} data-name="Sidebar">
      <LoanSidebar />
    </div>
  );
}

function LoanCreationPage() {
  return (
    <div className="bg-[#f7f5f4] content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-name="LoanCreationPage">
      <MainContent1 />
      <Sidebar />
    </div>
  );
}

function MainContent() {
  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[993px] items-start min-h-px min-w-px overflow-clip relative" data-name="Main Content">
      <LoanCreationPage />
    </div>
  );
}

function Container() {
  return (
    <div className="flex-[1947_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center overflow-clip relative rounded-[inherit] size-full">
        <MainContent />
      </div>
    </div>
  );
}

function AppLayout() {
  return (
    <div className="content-stretch flex h-[993px] items-start overflow-clip relative shrink-0 w-[1509px]" data-name="AppLayout">
      <Container />
    </div>
  );
}

function Icon12() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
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

function Button14() {
  return (
    <div className="bg-[#9d2ded] flex-[1_0_0] min-h-px min-w-px relative rounded-[33554400px] shadow-[0px_25px_50px_0px_rgba(0,0,0,0.25)] w-[52px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[16px] relative size-full">
        <Icon12 />
      </div>
    </div>
  );
}

function FloatingAiAssistant() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[18px] size-[52px] top-[919px]" data-name="FloatingAiAssistant">
      <Button14 />
    </div>
  );
}

function Icon13() {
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
          סגירה
        </p>
        <Icon13 />
      </div>
    </div>
  );
}

function Button15() {
  return (
    <div className="bg-[#f5f5f7] content-stretch flex h-[36px] items-center justify-end px-[9px] relative rounded-[14px] shrink-0" data-name="Button">
      <Frame2 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="relative shrink-0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <Button15 />
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="content-stretch flex h-[25.5px] items-center relative shrink-0 w-full" data-name="Container">
      <Frame1 />
    </div>
  );
}

function Container55() {
  return (
    <div className="absolute content-stretch flex flex-col h-[58.5px] items-start left-0 pb-px pt-[20px] px-[20px] top-0 w-[299px]" data-name="Container">
      <Container56 />
    </div>
  );
}

export default function CarLoanManagementPrototype() {
  return (
    <div className="bg-white content-stretch flex gap-[10px] items-center relative size-full" data-name="Car Loan Management Prototype">
      <AppLayout />
      <FloatingAiAssistant />
      <Container55 />
    </div>
  );
}