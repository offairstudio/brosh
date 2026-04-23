import svgPaths from "./svg-hz029hg1x8";
import imgImage from "./51c371c1edbcaedebe7320b4545b73d77c847af4.png";
import imgContainer from "./7c023a6ea82749b5bc6bbe45714bbe1fba2ad252.png";

function Icon() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d="M4.16667 10H15.8333" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M10 4.16667V15.8333" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-[#1250ff] content-stretch flex gap-[4px] h-[44px] items-center justify-end px-[16px] relative rounded-[12px] shrink-0" data-name="Container">
      <p className="font-['Heebo:Medium',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[13px] text-center text-white whitespace-nowrap" dir="auto">
        בקשה חדשה
      </p>
      <Icon />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-end justify-center not-italic relative shrink-0 text-right w-[315.563px] whitespace-nowrap" data-name="Container">
      <p className="font-['Fb_Cackau:Bold',sans-serif] leading-[39px] relative shrink-0 text-[#1d1d1f] text-[26px] tracking-[-0.4342px]" dir="auto">
        דף הבית
      </p>
      <p className="font-['Inter:Regular','Arimo:Regular',sans-serif] font-normal leading-[22.5px] relative shrink-0 text-[#86868b] text-[15px] tracking-[-0.2344px]" dir="auto">
        היי אבי, הנה כל בקשות המימון האחרונות שיצרת:
      </p>
    </div>
  );
}

function Pn() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="PN">
      <Container2 />
      <Container3 />
    </div>
  );
}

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

function Slot() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Slot">
      <StatusBadge />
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
    <div className="bg-white content-stretch flex flex-col items-end justify-center overflow-clip pb-px pt-[-103px] px-[-168px] relative rounded-[4px] shrink-0 size-[28px]" data-name="CarBrandLogo">
      <Image />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Slot />
      <CarBrandLogo />
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-end justify-end not-italic relative shrink-0 text-black w-full whitespace-nowrap" data-name="Container">
      <p className="font-['Fb_Cackau:Regular',sans-serif] leading-[normal] relative shrink-0 text-[26px] tracking-[-0.4342px]">₪85,000</p>
      <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] relative shrink-0 text-[11px] tracking-[0.0645px]" dir="auto">
        טויוטה קורולה 2023
      </p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-col items-end size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-end p-[12px] relative w-full">
          <Frame7 />
          <Container4 />
        </div>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex h-[19.5px] items-center justify-end relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] not-italic relative shrink-0 text-[11px] text-black text-right tracking-[0.0645px] whitespace-nowrap" dir="auto">
        ישראל ישראלי
      </p>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex h-[15px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="flex-[1_0_0] font-['Heebo:Regular',sans-serif] leading-[15px] min-h-px min-w-px not-italic relative text-[#5c5c5c] text-[10px] text-right">012345678</p>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col h-[34.5px] items-start relative shrink-0 w-[79.875px]" data-name="Container">
      <Container7 />
      <Container8 />
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex items-center justify-center px-[9px] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgContainer} />
      <p className="font-['Heebo:SemiBold',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[#6e6e73] text-[12px] text-right whitespace-nowrap" dir="auto">
        י
      </p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="relative shrink-0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center relative">
        <Container6 />
        <Container9 />
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-[-1px] pointer-events-none" />
      <div className="flex flex-col items-end justify-center size-full">
        <div className="content-stretch flex flex-col items-end justify-center p-[12px] relative w-full">
          <Frame8 />
        </div>
      </div>
    </div>
  );
}

function Text1() {
  return <div className="bg-[#c7c7cc] rounded-[33554400px] shrink-0 size-[6px]" data-name="Text" />;
}

function StatusBadge1() {
  return (
    <div className="bg-[#f5f5f7] content-stretch flex gap-[5px] items-center px-[10px] py-[2px] relative rounded-[33554400px] shrink-0" data-name="StatusBadge">
      <p className="font-['Heebo:Medium',sans-serif] leading-[16.5px] not-italic relative shrink-0 text-[#86868b] text-[11px] text-right whitespace-nowrap" dir="auto">
        טיוטה
      </p>
      <Text1 />
    </div>
  );
}

function Slot1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Slot">
      <StatusBadge1 />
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
    <div className="bg-white content-stretch flex flex-col items-end justify-center overflow-clip pb-px pt-[-103px] px-[-168px] relative rounded-[4px] shrink-0 size-[28px]" data-name="CarBrandLogo">
      <Image1 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Slot1 />
      <CarBrandLogo1 />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-end justify-end not-italic relative shrink-0 text-black w-full whitespace-nowrap" data-name="Container">
      <p className="font-['Fb_Cackau:Regular',sans-serif] leading-[normal] relative shrink-0 text-[26px] tracking-[-0.4342px]">₪85,000</p>
      <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] relative shrink-0 text-[11px] tracking-[0.0645px]" dir="auto">
        טויוטה קורולה 2023
      </p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-col items-end size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-end p-[12px] relative w-full">
          <Frame9 />
          <Container10 />
        </div>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex h-[19.5px] items-center justify-end relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] not-italic relative shrink-0 text-[11px] text-black text-right tracking-[0.0645px] whitespace-nowrap" dir="auto">
        ישראל ישראלי
      </p>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex h-[15px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="flex-[1_0_0] font-['Heebo:Regular',sans-serif] leading-[15px] min-h-px min-w-px not-italic relative text-[#5c5c5c] text-[10px] text-right">012345678</p>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col h-[34.5px] items-start relative shrink-0 w-[79.875px]" data-name="Container">
      <Container13 />
      <Container14 />
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex items-center justify-center px-[9px] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgContainer} />
      <p className="font-['Heebo:SemiBold',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[#6e6e73] text-[12px] text-right whitespace-nowrap" dir="auto">
        י
      </p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="relative shrink-0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center relative">
        <Container12 />
        <Container15 />
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-[-1px] pointer-events-none" />
      <div className="flex flex-col items-end justify-center size-full">
        <div className="content-stretch flex flex-col items-end justify-center p-[12px] relative w-full">
          <Frame10 />
        </div>
      </div>
    </div>
  );
}

function Text2() {
  return <div className="bg-[#c7c7cc] rounded-[33554400px] shrink-0 size-[6px]" data-name="Text" />;
}

function StatusBadge2() {
  return (
    <div className="bg-[#f5f5f7] content-stretch flex gap-[5px] items-center px-[10px] py-[2px] relative rounded-[33554400px] shrink-0" data-name="StatusBadge">
      <p className="font-['Heebo:Medium',sans-serif] leading-[16.5px] not-italic relative shrink-0 text-[#86868b] text-[11px] text-right whitespace-nowrap" dir="auto">
        טיוטה
      </p>
      <Text2 />
    </div>
  );
}

function Slot2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Slot">
      <StatusBadge2 />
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
    <div className="bg-white content-stretch flex flex-col items-end justify-center overflow-clip pb-px pt-[-103px] px-[-168px] relative rounded-[4px] shrink-0 size-[28px]" data-name="CarBrandLogo">
      <Image2 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Slot2 />
      <CarBrandLogo2 />
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-end justify-end not-italic relative shrink-0 text-black w-full whitespace-nowrap" data-name="Container">
      <p className="font-['Fb_Cackau:Regular',sans-serif] leading-[normal] relative shrink-0 text-[26px] tracking-[-0.4342px]">₪85,000</p>
      <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] relative shrink-0 text-[11px] tracking-[0.0645px]" dir="auto">
        טויוטה קורולה 2023
      </p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-col items-end size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-end p-[12px] relative w-full">
          <Frame11 />
          <Container16 />
        </div>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex h-[19.5px] items-center justify-end relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] not-italic relative shrink-0 text-[11px] text-black text-right tracking-[0.0645px] whitespace-nowrap" dir="auto">
        ישראל ישראלי
      </p>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex h-[15px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="flex-[1_0_0] font-['Heebo:Regular',sans-serif] leading-[15px] min-h-px min-w-px not-italic relative text-[#5c5c5c] text-[10px] text-right">012345678</p>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col h-[34.5px] items-start relative shrink-0 w-[79.875px]" data-name="Container">
      <Container19 />
      <Container20 />
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex items-center justify-center px-[9px] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgContainer} />
      <p className="font-['Heebo:SemiBold',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[#6e6e73] text-[12px] text-right whitespace-nowrap" dir="auto">
        י
      </p>
    </div>
  );
}

function Frame12() {
  return (
    <div className="relative shrink-0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center relative">
        <Container18 />
        <Container21 />
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-[-1px] pointer-events-none" />
      <div className="flex flex-col items-end justify-center size-full">
        <div className="content-stretch flex flex-col items-end justify-center p-[12px] relative w-full">
          <Frame12 />
        </div>
      </div>
    </div>
  );
}

function Text3() {
  return <div className="bg-[#02a95c] rounded-[33554400px] shrink-0 size-[6px]" data-name="Text" />;
}

function StatusBadge3() {
  return (
    <div className="bg-[#e6f7ef] content-stretch flex gap-[6px] items-center px-[9px] py-[2px] relative rounded-[33554400px] shrink-0" data-name="StatusBadge">
      <p className="font-['Heebo:Medium',sans-serif] leading-[16.5px] not-italic relative shrink-0 text-[#02a95c] text-[11px] text-right whitespace-nowrap" dir="auto">
        בבדיקה ראשונית
      </p>
      <Text3 />
    </div>
  );
}

function Slot3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Slot">
      <StatusBadge3 />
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
    <div className="bg-white content-stretch flex flex-col items-end justify-center overflow-clip pb-px pt-[-103px] px-[-168px] relative rounded-[4px] shrink-0 size-[28px]" data-name="CarBrandLogo">
      <Image3 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Slot3 />
      <CarBrandLogo3 />
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-end justify-end not-italic relative shrink-0 text-black w-full whitespace-nowrap" data-name="Container">
      <p className="font-['Fb_Cackau:Regular',sans-serif] leading-[normal] relative shrink-0 text-[26px] tracking-[-0.4342px]">₪85,000</p>
      <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] relative shrink-0 text-[11px] tracking-[0.0645px]" dir="auto">
        טויוטה קורולה 2023
      </p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-col items-end size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-end p-[12px] relative w-full">
          <Frame14 />
          <Container22 />
        </div>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex h-[19.5px] items-center justify-end relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] not-italic relative shrink-0 text-[11px] text-black text-right tracking-[0.0645px] whitespace-nowrap" dir="auto">
        ישראל ישראלי
      </p>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex h-[15px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="flex-[1_0_0] font-['Heebo:Regular',sans-serif] leading-[15px] min-h-px min-w-px not-italic relative text-[#5c5c5c] text-[10px] text-right">012345678</p>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col h-[34.5px] items-start relative shrink-0 w-[79.875px]" data-name="Container">
      <Container25 />
      <Container26 />
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex items-center justify-center px-[9px] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgContainer} />
      <p className="font-['Heebo:SemiBold',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[#6e6e73] text-[12px] text-right whitespace-nowrap" dir="auto">
        י
      </p>
    </div>
  );
}

function Frame15() {
  return (
    <div className="relative shrink-0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center relative">
        <Container24 />
        <Container27 />
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-[-1px] pointer-events-none" />
      <div className="flex flex-col items-end justify-center size-full">
        <div className="content-stretch flex flex-col items-end justify-center p-[12px] relative w-full">
          <Frame15 />
        </div>
      </div>
    </div>
  );
}

function Text4() {
  return <div className="bg-[#c7c7cc] rounded-[33554400px] shrink-0 size-[6px]" data-name="Text" />;
}

function StatusBadge4() {
  return (
    <div className="bg-[#f5f5f7] content-stretch flex gap-[5px] items-center px-[10px] py-[2px] relative rounded-[33554400px] shrink-0" data-name="StatusBadge">
      <p className="font-['Heebo:Medium',sans-serif] leading-[16.5px] not-italic relative shrink-0 text-[#86868b] text-[11px] text-right whitespace-nowrap" dir="auto">
        טיוטה
      </p>
      <Text4 />
    </div>
  );
}

function Slot4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Slot">
      {children || <StatusBadge4 />}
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
    <div className="bg-white content-stretch flex flex-col items-end justify-center overflow-clip pb-px pt-[-103px] px-[-168px] relative rounded-[4px] shrink-0 size-[28px]" data-name="CarBrandLogo">
      <Image4 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Slot4 />
      <CarBrandLogo4 />
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex flex-col items-end justify-end not-italic relative shrink-0 text-black w-full whitespace-nowrap" data-name="Container">
      <p className="font-['Fb_Cackau:Regular',sans-serif] leading-[normal] relative shrink-0 text-[26px] tracking-[-0.4342px]">₪85,000</p>
      <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] relative shrink-0 text-[11px] tracking-[0.0645px]" dir="auto">
        טויוטה קורולה 2023
      </p>
    </div>
  );
}

function Frame16() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-col items-end size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-end p-[12px] relative w-full">
          <Frame17 />
          <Container29 />
        </div>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex h-[19.5px] items-center justify-end relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[16.5px] not-italic relative shrink-0 text-[11px] text-black text-right tracking-[0.0645px] whitespace-nowrap" dir="auto">
        ישראל ישראלי
      </p>
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex h-[15px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="flex-[1_0_0] font-['Heebo:Regular',sans-serif] leading-[15px] min-h-px min-w-px not-italic relative text-[#5c5c5c] text-[10px] text-right">012345678</p>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex flex-col h-[34.5px] items-start relative shrink-0 w-[79.875px]" data-name="Container">
      <Container32 />
      <Container33 />
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex items-center justify-center px-[9px] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgContainer} />
      <p className="font-['Heebo:SemiBold',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[#6e6e73] text-[12px] text-right whitespace-nowrap" dir="auto">
        י
      </p>
    </div>
  );
}

function Frame18() {
  return (
    <div className="relative shrink-0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center relative">
        <Container31 />
        <Container34 />
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-[-1px] pointer-events-none" />
      <div className="flex flex-col items-end justify-center size-full">
        <div className="content-stretch flex flex-col items-end justify-center p-[12px] relative w-full">
          <Frame18 />
        </div>
      </div>
    </div>
  );
}
type Container28Props = {
  className?: string;
  children?: React.ReactNode | null;
};

function Container28({ className, children = null }: Container28Props) {
  return (
    <div className={className || "bg-white relative rounded-[16px] shrink-0 w-[187.219px]"} data-name="Container">
      <div className="content-stretch flex flex-col gap-[4px] items-end overflow-clip relative rounded-[inherit] w-full">
        <Frame16 />
        <Container30 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.04)]" />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-end relative shrink-0 w-full">
      <div className="bg-white relative rounded-[16px] shrink-0 w-[187.219px]" data-name="Container">
        <div className="content-stretch flex flex-col gap-[4px] items-end overflow-clip relative rounded-[inherit] w-full">
          <Frame4 />
          <Container5 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.04)]" />
      </div>
      <div className="bg-white relative rounded-[16px] shrink-0 w-[187.219px]" data-name="Container">
        <div className="content-stretch flex flex-col gap-[4px] items-end overflow-clip relative rounded-[inherit] w-full">
          <Frame5 />
          <Container11 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.04)]" />
      </div>
      <div className="bg-white relative rounded-[16px] shrink-0 w-[187.219px]" data-name="Container">
        <div className="content-stretch flex flex-col gap-[4px] items-end overflow-clip relative rounded-[inherit] w-full">
          <Frame6 />
          <Container17 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.04)]" />
      </div>
      <div className="bg-white relative rounded-[16px] shrink-0 w-[187.219px]" data-name="Container">
        <div className="content-stretch flex flex-col gap-[4px] items-end overflow-clip relative rounded-[inherit] w-full">
          <Frame13 />
          <Container23 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.04)]" />
      </div>
      <Container28 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full">
      <Frame2 />
    </div>
  );
}

function Container36() {
  return (
    <div className="h-[60.5px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end px-[20px] relative size-full">
          <p className="font-['Fb_Cackau:Bold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#2c2c2c] text-[20px] whitespace-nowrap" dir="auto">
            בקשות מימון
          </p>
        </div>
      </div>
    </div>
  );
}

function TextInput() {
  return (
    <div className="absolute bg-white h-[47px] left-0 rounded-[43px] top-0 w-[755.75px]" data-name="Text Input">
      <div className="content-stretch flex items-center justify-end overflow-clip pl-[40px] pr-[44px] py-[12px] relative rounded-[inherit] size-full">
        <p className="font-['Heebo:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#c7c7cc] text-[14px] whitespace-nowrap" dir="auto">
          חיפוש לפי שם לקוח, ת.ז, רכב...
        </p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[43px]" />
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[721.75px] size-[18px] top-[14.5px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Icon">
          <path d={svgPaths.p126da180} id="Vector" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M15.75 15.75L12.525 12.525" id="Vector_2" stroke="var(--stroke-0, #86868B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Container38() {
  return (
    <div className="h-[47px] relative shrink-0 w-[755.75px]" data-name="Container">
      <TextInput />
      <Icon1 />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-white h-full relative rounded-[33554400px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center px-[17px] py-[9px] relative">
          <p className="font-['Heebo:Medium',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2c2c2c] text-[0px] text-center w-[48.188px]" dir="auto">
            <span className="leading-[19.5px] text-[13px]">{`לטיפול `}</span>
            <span className="leading-[16.5px] text-[#86868b] text-[11px]">3</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-white h-full relative rounded-[33554400px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center px-[17px] py-[9px] relative">
          <p className="font-['Heebo:Medium',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2c2c2c] text-[0px] text-center whitespace-nowrap" dir="auto">
            <span className="leading-[19.5px] text-[13px]">{`בקשות פעילות `}</span>
            <span className="leading-[16.5px] text-[#86868b] text-[11px]">4</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-white h-full relative rounded-[33554400px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center px-[17px] py-[9px] relative">
          <p className="font-['Heebo:Medium',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2c2c2c] text-[0px] text-center w-[48.188px]" dir="auto">
            <span className="leading-[19.5px] text-[13px]">{`טיוטה `}</span>
            <span className="leading-[16.5px] text-[#86868b] text-[11px]">3</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-black h-full relative rounded-[33554400px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)] shrink-0" data-name="Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center px-[16px] py-[8px] relative">
          <p className="font-['Heebo:Medium',sans-serif] leading-[0] not-italic relative shrink-0 text-[0px] text-center text-white w-[33.844px]" dir="auto">
            <span className="leading-[19.5px] text-[13px]">{`הכל `}</span>
            <span className="leading-[16.5px] text-[11px] text-[rgba(255,255,255,0.7)]">6</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex gap-[8px] h-[47px] items-center overflow-clip relative shrink-0" data-name="Container">
      <Button />
      <Button1 />
      <Button2 />
      <Button3 />
    </div>
  );
}

function Container37() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-end px-[24px] py-[16px] relative w-full">
          <Container38 />
          <Container39 />
        </div>
      </div>
    </div>
  );
}

function HeaderCell() {
  return (
    <div className="absolute h-[37.5px] left-[886.17px] top-0 w-[215.828px]" data-name="Header Cell">
      <p className="-translate-x-full absolute font-['Heebo:Medium',sans-serif] leading-[16.5px] left-[195.97px] not-italic text-[#86868b] text-[11px] text-right top-[8.5px] tracking-[0.275px] uppercase whitespace-nowrap" dir="auto">
        לקוח
      </p>
    </div>
  );
}

function HeaderCell1() {
  return (
    <div className="absolute h-[37.5px] left-[674.91px] top-0 w-[211.266px]" data-name="Header Cell">
      <p className="-translate-x-full absolute font-['Heebo:Medium',sans-serif] leading-[16.5px] left-[192.2px] not-italic text-[#86868b] text-[11px] text-right top-[8.5px] tracking-[0.275px] uppercase whitespace-nowrap" dir="auto">
        רכב
      </p>
    </div>
  );
}

function HeaderCell2() {
  return (
    <div className="absolute h-[37.5px] left-[533.14px] top-0 w-[141.766px]" data-name="Header Cell">
      <p className="-translate-x-full absolute font-['Heebo:Medium',sans-serif] leading-[16.5px] left-[122.28px] not-italic text-[#86868b] text-[11px] text-right top-[8.5px] tracking-[0.275px] uppercase whitespace-nowrap" dir="auto">
        סכום
      </p>
    </div>
  );
}

function HeaderCell3() {
  return (
    <div className="absolute h-[37.5px] left-[399.81px] top-0 w-[133.328px]" data-name="Header Cell">
      <p className="-translate-x-full absolute font-['Heebo:Medium',sans-serif] leading-[16.5px] left-[113.86px] not-italic text-[#86868b] text-[11px] text-right top-[8.5px] tracking-[0.275px] uppercase whitespace-nowrap" dir="auto">
        מממנים
      </p>
    </div>
  );
}

function HeaderCell4() {
  return (
    <div className="absolute h-[37.5px] left-[201.73px] top-0 w-[198.078px]" data-name="Header Cell">
      <p className="-translate-x-full absolute font-['Heebo:Medium',sans-serif] leading-[16.5px] left-[178.59px] not-italic text-[#86868b] text-[11px] text-right top-[8.5px] tracking-[0.275px] uppercase whitespace-nowrap" dir="auto">
        סטטוס
      </p>
    </div>
  );
}

function HeaderCell5() {
  return (
    <div className="absolute h-[37.5px] left-[68px] top-0 w-[133.734px]" data-name="Header Cell">
      <p className="-translate-x-full absolute font-['Heebo:Medium',sans-serif] leading-[16.5px] left-[113.88px] not-italic text-[#86868b] text-[11px] text-right top-[8.5px] tracking-[0.275px] uppercase whitespace-nowrap" dir="auto">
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
    <div className="h-[37.5px] relative shrink-0 w-[1102px]" data-name="Table Row">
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
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Table Header">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid border-t inset-0 pointer-events-none" />
      <TableRow />
    </div>
  );
}

function TableCell() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[133.734px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Heebo:Regular',sans-serif] leading-[18px] left-[114.44px] not-italic text-[#86868b] text-[12px] text-right top-[22.75px] whitespace-nowrap">13.02.2026</p>
    </div>
  );
}

function Text5() {
  return <div className="absolute bg-[#02a95c] left-[92.56px] rounded-[33554400px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function StatusBadge5() {
  return (
    <div className="absolute bg-[#e6f7ef] h-[24.5px] left-[69.52px] rounded-[33554400px] top-[19.5px] w-[108.563px]" data-name="StatusBadge">
      <Text5 />
      <p className="-translate-x-full absolute font-['Heebo:Medium',sans-serif] leading-[16.5px] left-[87px] not-italic text-[#02a95c] text-[11px] text-right top-[2px] whitespace-nowrap" dir="auto">
        בבדיקה ראשונית
      </p>
    </div>
  );
}

function TableCell1() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[198.078px]" data-name="Table Cell">
      <StatusBadge5 />
    </div>
  );
}

function Container41() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[2px] relative size-full">
        <p className="font-['Heebo:SemiBold',sans-serif] font-semibold leading-[13.5px] relative shrink-0 text-[#86868b] text-[9px] text-right whitespace-nowrap" dir="auto">
          פ
        </p>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[2px] relative size-full">
        <p className="font-['Heebo:SemiBold',sans-serif] font-semibold leading-[13.5px] relative shrink-0 text-[#86868b] text-[9px] text-right whitespace-nowrap" dir="auto">
          מ
        </p>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="absolute content-stretch flex h-[24px] items-start left-[20px] pl-[51.328px] top-[19.75px] w-[93.328px]" data-name="Container">
      <Container41 />
      <Container42 />
    </div>
  );
}

function TableCell2() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[133.328px]" data-name="Table Cell">
      <Container40 />
    </div>
  );
}

function Container43() {
  return (
    <div className="absolute content-stretch flex h-[19.5px] items-start left-[20px] top-[22px] w-[101.766px]" data-name="Container">
      <p className="flex-[1_0_0] font-['Heebo:SemiBold',sans-serif] font-semibold leading-[19.5px] min-h-px min-w-px relative text-[#2c2c2c] text-[13px] text-right">₪85,000</p>
    </div>
  );
}

function TableCell3() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[141.766px]" data-name="Table Cell">
      <Container43 />
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Container">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#86868b] text-[12px] whitespace-nowrap">GLI 1.6</p>
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex flex-col h-[39px] items-end relative shrink-0" data-name="Container">
      <p className="font-['Inter:Semi_Bold','Arimo:Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[#1d1d1f] text-[14px] tracking-[-0.1504px] whitespace-nowrap" dir="auto">
        טויוטה קורולה
      </p>
      <Container46 />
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
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip pb-px pt-[-103px] px-[-168px] relative rounded-[4px] shrink-0 size-[28px]" data-name="CarBrandLogo">
      <Image5 />
    </div>
  );
}

function Container44() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-center left-[31.87px] top-[-9.06px]" data-name="Container">
      <Container45 />
      <CarBrandLogo5 />
    </div>
  );
}

function TableCell5() {
  return (
    <div className="absolute h-[72px] left-[37.16px] top-[22px] w-[185.734px]" data-name="Table Cell">
      <Container44 />
    </div>
  );
}

function TableCell4() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[211.266px]" data-name="Table Cell">
      <TableCell5 />
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex h-[19.5px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="font-['Heebo:Medium',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[#2c2c2c] text-[13px] text-right whitespace-nowrap" dir="auto">
        ישראל ישראלי
      </p>
    </div>
  );
}

function Container50() {
  return (
    <div className="content-stretch flex h-[15px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="flex-[1_0_0] font-['Heebo:Regular',sans-serif] leading-[15px] min-h-px min-w-px not-italic relative text-[#86868b] text-[10px] text-right">012345678</p>
    </div>
  );
}

function Container48() {
  return (
    <div className="h-[34.5px] relative shrink-0 w-[79.875px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container49 />
        <Container50 />
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgContainer} />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[9px] relative size-full">
        <p className="font-['Heebo:SemiBold',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[#6e6e73] text-[12px] text-right whitespace-nowrap" dir="auto">
          י
        </p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="absolute content-stretch flex gap-[10px] h-[34.5px] items-center left-[20px] pl-[53.953px] top-[14.5px] w-[175.828px]" data-name="Container">
      <Container48 />
      <Container51 />
    </div>
  );
}

function TableCell6() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[215.828px]" data-name="Table Cell">
      <Container47 />
    </div>
  );
}

function TableCell7() {
  return <div className="absolute h-[63.5px] left-0 top-0 w-[68px]" data-name="Table Cell" />;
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
      <TableCell6 />
      <TableCell7 />
    </div>
  );
}

function TableCell8() {
  return (
    <div className="h-[65.5px] relative shrink-0 w-[133.734px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Heebo:Regular',sans-serif] leading-[18px] left-[114.44px] not-italic text-[#86868b] text-[12px] text-right top-[23.75px] whitespace-nowrap">12.02.2026</p>
    </div>
  );
}

function Text6() {
  return <div className="absolute bg-[#00bc7d] left-[87.31px] rounded-[33554400px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function StatusBadge6() {
  return (
    <div className="absolute bg-[#ecfdf5] h-[24.5px] left-[74.77px] rounded-[33554400px] top-[20.5px] w-[103.313px]" data-name="StatusBadge">
      <Text6 />
      <p className="-translate-x-full absolute font-['Heebo:Medium',sans-serif] leading-[16.5px] left-[82px] not-italic text-[#007a55] text-[11px] text-right top-[2px] whitespace-nowrap" dir="auto">
        מאושר עקרונית
      </p>
    </div>
  );
}

function TableCell9() {
  return (
    <div className="h-[65.5px] relative shrink-0 w-[198.078px]" data-name="Table Cell">
      <StatusBadge6 />
    </div>
  );
}

function Container53() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[2px] relative size-full">
        <p className="font-['Heebo:SemiBold',sans-serif] font-semibold leading-[13.5px] relative shrink-0 text-[#86868b] text-[9px] text-right whitespace-nowrap">M</p>
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[2px] relative size-full">
        <p className="font-['Heebo:SemiBold',sans-serif] font-semibold leading-[13.5px] relative shrink-0 text-[#86868b] text-[9px] text-right whitespace-nowrap" dir="auto">
          כ
        </p>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="absolute content-stretch flex h-[24px] items-start left-[20px] pl-[51.328px] top-[20.75px] w-[93.328px]" data-name="Container">
      <Container53 />
      <Container54 />
    </div>
  );
}

function TableCell10() {
  return (
    <div className="h-[65.5px] relative shrink-0 w-[133.328px]" data-name="Table Cell">
      <Container52 />
    </div>
  );
}

function Container55() {
  return (
    <div className="absolute content-stretch flex h-[19.5px] items-start left-[20px] top-[14.5px] w-[101.766px]" data-name="Container">
      <p className="flex-[1_0_0] font-['Heebo:SemiBold',sans-serif] font-semibold leading-[19.5px] min-h-px min-w-px relative text-[#2c2c2c] text-[13px] text-right">₪45,000</p>
    </div>
  );
}

function Icon2() {
  return (
    <div className="absolute left-[91.77px] size-[10px] top-[2.5px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g clipPath="url(#clip0_496_3047)" id="Icon">
          <path d={svgPaths.p145415f0} id="Vector" stroke="var(--stroke-0, #E17100)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.833333" />
          <path d="M5 3.75V5.41667" id="Vector_2" stroke="var(--stroke-0, #E17100)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.833333" />
          <path d="M5 7.08333H5.00417" id="Vector_3" stroke="var(--stroke-0, #E17100)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.833333" />
        </g>
        <defs>
          <clipPath id="clip0_496_3047">
            <rect fill="white" height="10" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container56() {
  return (
    <div className="absolute h-[15px] left-[20px] top-[36px] w-[101.766px]" data-name="Container">
      <Icon2 />
      <p className="-translate-x-full absolute font-['Heebo:Regular',sans-serif] leading-[15px] left-[88.44px] not-italic text-[#e17100] text-[10px] text-right top-0 whitespace-nowrap" dir="auto">
        פער ₪7,000
      </p>
    </div>
  );
}

function TableCell11() {
  return (
    <div className="h-[65.5px] relative shrink-0 w-[141.766px]" data-name="Table Cell">
      <Container55 />
      <Container56 />
    </div>
  );
}

function TableCell12() {
  return (
    <div className="h-[65.5px] relative shrink-0 w-[211.266px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Heebo:Medium',sans-serif] leading-[19.5px] left-[191.94px] not-italic text-[#2c2c2c] text-[13px] text-right top-[23px] whitespace-nowrap" dir="auto">
        קיה פיקנטו 2021
      </p>
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex h-[19.5px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="flex-[1_0_0] font-['Heebo:Medium',sans-serif] leading-[19.5px] min-h-px min-w-px not-italic relative text-[#2c2c2c] text-[13px] text-right" dir="auto">
        שרה כהן
      </p>
    </div>
  );
}

function Container60() {
  return (
    <div className="content-stretch flex h-[15px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="font-['Heebo:Regular',sans-serif] leading-[15px] not-italic relative shrink-0 text-[#86868b] text-[10px] text-right whitespace-nowrap">023456789</p>
    </div>
  );
}

function Container58() {
  return (
    <div className="h-[34.5px] relative shrink-0 w-[50.594px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container59 />
        <Container60 />
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgContainer} />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[9px] relative size-full">
        <p className="font-['Heebo:SemiBold',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[#6e6e73] text-[12px] text-right whitespace-nowrap" dir="auto">
          ש
        </p>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="absolute content-stretch flex gap-[10px] h-[34.5px] items-center left-[20px] pl-[83.234px] top-[15.5px] w-[175.828px]" data-name="Container">
      <Container58 />
      <Container61 />
    </div>
  );
}

function TableCell13() {
  return (
    <div className="h-[65.5px] relative shrink-0 w-[215.828px]" data-name="Table Cell">
      <Container57 />
    </div>
  );
}

function TableCell14() {
  return <div className="absolute h-[65.5px] left-0 top-0 w-[68px]" data-name="Table Cell" />;
}

function TableRow2() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Table Row">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-b border-solid inset-0 pointer-events-none" />
      <TableCell8 />
      <TableCell9 />
      <TableCell10 />
      <TableCell11 />
      <TableCell12 />
      <TableCell13 />
      <TableCell14 />
    </div>
  );
}

function TableCell15() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[133.734px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Heebo:Regular',sans-serif] leading-[18px] left-[114.44px] not-italic text-[#86868b] text-[12px] text-right top-[22.75px] whitespace-nowrap">11.02.2026</p>
    </div>
  );
}

function Text7() {
  return <div className="absolute bg-[#c7c7cc] left-[43.05px] rounded-[33554400px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function StatusBadge7() {
  return (
    <div className="absolute bg-[#f5f5f7] h-[24.5px] left-[119.03px] rounded-[33554400px] top-[19.5px] w-[59.047px]" data-name="StatusBadge">
      <Text7 />
      <p className="-translate-x-full absolute font-['Heebo:Medium',sans-serif] leading-[16.5px] left-[38px] not-italic text-[#86868b] text-[11px] text-right top-[2px] whitespace-nowrap" dir="auto">
        טיוטה
      </p>
    </div>
  );
}

function TableCell16() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[198.078px]" data-name="Table Cell">
      <StatusBadge7 />
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[8.594px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-full absolute font-['Heebo:Regular',sans-serif] leading-[16.5px] left-[9px] not-italic text-[#c7c7cc] text-[11px] text-right top-[-2px] whitespace-nowrap">—</p>
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="absolute content-stretch flex h-[16.5px] items-start left-[20px] pl-[84.734px] top-[23.5px] w-[93.328px]" data-name="Container">
      <Text8 />
    </div>
  );
}

function TableCell17() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[133.328px]" data-name="Table Cell">
      <Container62 />
    </div>
  );
}

function Container63() {
  return (
    <div className="absolute content-stretch flex h-[19.5px] items-start left-[20px] top-[22px] w-[101.766px]" data-name="Container">
      <p className="flex-[1_0_0] font-['Heebo:SemiBold',sans-serif] font-semibold leading-[19.5px] min-h-px min-w-px relative text-[#2c2c2c] text-[13px] text-right">₪120,000</p>
    </div>
  );
}

function TableCell18() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[141.766px]" data-name="Table Cell">
      <Container63 />
    </div>
  );
}

function TableCell19() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[211.266px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Heebo:Medium',sans-serif] leading-[19.5px] left-[191.97px] not-italic text-[#2c2c2c] text-[13px] text-right top-[22px] whitespace-nowrap" dir="auto">
        יונדאי טוסון 2024
      </p>
    </div>
  );
}

function Container66() {
  return (
    <div className="content-stretch flex h-[19.5px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="flex-[1_0_0] font-['Heebo:Medium',sans-serif] leading-[19.5px] min-h-px min-w-px not-italic relative text-[#2c2c2c] text-[13px] text-right" dir="auto">
        דוד לוי
      </p>
    </div>
  );
}

function Container67() {
  return (
    <div className="content-stretch flex h-[15px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="font-['Heebo:Regular',sans-serif] leading-[15px] not-italic relative shrink-0 text-[#86868b] text-[10px] text-right whitespace-nowrap">034567890</p>
    </div>
  );
}

function Container65() {
  return (
    <div className="h-[34.5px] relative shrink-0 w-[50.594px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container66 />
        <Container67 />
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgContainer} />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[9px] relative size-full">
        <p className="font-['Heebo:SemiBold',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[#6e6e73] text-[12px] text-right whitespace-nowrap" dir="auto">
          ד
        </p>
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="absolute content-stretch flex gap-[10px] h-[34.5px] items-center left-[20px] pl-[83.234px] top-[14.5px] w-[175.828px]" data-name="Container">
      <Container65 />
      <Container68 />
    </div>
  );
}

function TableCell20() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[215.828px]" data-name="Table Cell">
      <Container64 />
    </div>
  );
}

function TableCell21() {
  return <div className="absolute h-[63.5px] left-0 top-0 w-[68px]" data-name="Table Cell" />;
}

function TableRow3() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Table Row">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-b border-solid inset-0 pointer-events-none" />
      <TableCell15 />
      <TableCell16 />
      <TableCell17 />
      <TableCell18 />
      <TableCell19 />
      <TableCell20 />
      <TableCell21 />
    </div>
  );
}

function TableCell22() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[133.734px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Heebo:Regular',sans-serif] leading-[18px] left-[114.44px] not-italic text-[#86868b] text-[12px] text-right top-[22.75px] whitespace-nowrap">10.02.2026</p>
    </div>
  );
}

function Text9() {
  return <div className="absolute bg-[#00bc7d] left-[66.03px] rounded-[33554400px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function StatusBadge8() {
  return (
    <div className="absolute bg-[#ecfdf5] h-[24.5px] left-[96.05px] rounded-[33554400px] top-[19.5px] w-[82.031px]" data-name="StatusBadge">
      <Text9 />
      <p className="-translate-x-full absolute font-['Heebo:Medium',sans-serif] leading-[16.5px] left-[61px] not-italic text-[#007a55] text-[11px] text-right top-[2px] whitespace-nowrap" dir="auto">
        הועבר כסף
      </p>
    </div>
  );
}

function TableCell23() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[198.078px]" data-name="Table Cell">
      <StatusBadge8 />
    </div>
  );
}

function Container70() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[2px] relative size-full">
        <p className="font-['Heebo:SemiBold',sans-serif] font-semibold leading-[13.5px] relative shrink-0 text-[#86868b] text-[9px] text-right whitespace-nowrap" dir="auto">
          מ
        </p>
      </div>
    </div>
  );
}

function Container69() {
  return (
    <div className="absolute content-stretch flex h-[24px] items-start left-[20px] pl-[69.328px] top-[19.75px] w-[93.328px]" data-name="Container">
      <Container70 />
    </div>
  );
}

function TableCell24() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[133.328px]" data-name="Table Cell">
      <Container69 />
    </div>
  );
}

function Container71() {
  return (
    <div className="absolute content-stretch flex h-[19.5px] items-start left-[20px] top-[22px] w-[101.766px]" data-name="Container">
      <p className="flex-[1_0_0] font-['Heebo:SemiBold',sans-serif] font-semibold leading-[19.5px] min-h-px min-w-px relative text-[#2c2c2c] text-[13px] text-right">₪60,000</p>
    </div>
  );
}

function TableCell25() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[141.766px]" data-name="Table Cell">
      <Container71 />
    </div>
  );
}

function TableCell26() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[211.266px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Heebo:Medium',sans-serif] leading-[19.5px] left-[191.78px] not-italic text-[#2c2c2c] text-[13px] text-right top-[22px] whitespace-nowrap" dir="auto">
        מאזדה 3 2020
      </p>
    </div>
  );
}

function Container74() {
  return (
    <div className="content-stretch flex h-[19.5px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="font-['Heebo:Medium',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[#2c2c2c] text-[13px] text-right whitespace-nowrap" dir="auto">
        רונית אברהם
      </p>
    </div>
  );
}

function Container75() {
  return (
    <div className="content-stretch flex h-[15px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="flex-[1_0_0] font-['Heebo:Regular',sans-serif] leading-[15px] min-h-px min-w-px not-italic relative text-[#86868b] text-[10px] text-right">045678901</p>
    </div>
  );
}

function Container73() {
  return (
    <div className="h-[34.5px] relative shrink-0 w-[68.547px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container74 />
        <Container75 />
      </div>
    </div>
  );
}

function Container76() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgContainer} />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[9px] relative size-full">
        <p className="font-['Heebo:SemiBold',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[#6e6e73] text-[12px] text-right whitespace-nowrap" dir="auto">
          ר
        </p>
      </div>
    </div>
  );
}

function Container72() {
  return (
    <div className="absolute content-stretch flex gap-[10px] h-[34.5px] items-center left-[20px] pl-[65.281px] top-[14.5px] w-[175.828px]" data-name="Container">
      <Container73 />
      <Container76 />
    </div>
  );
}

function TableCell27() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[215.828px]" data-name="Table Cell">
      <Container72 />
    </div>
  );
}

function TableCell28() {
  return <div className="absolute h-[63.5px] left-0 top-0 w-[68px]" data-name="Table Cell" />;
}

function TableRow4() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Table Row">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-b border-solid inset-0 pointer-events-none" />
      <TableCell22 />
      <TableCell23 />
      <TableCell24 />
      <TableCell25 />
      <TableCell26 />
      <TableCell27 />
      <TableCell28 />
    </div>
  );
}

function TableCell29() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[133.734px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Heebo:Regular',sans-serif] leading-[18px] left-[114.44px] not-italic text-[#86868b] text-[12px] text-right top-[22.75px] whitespace-nowrap">10.02.2026</p>
    </div>
  );
}

function Text10() {
  return <div className="absolute bg-[#fb2c36] left-[39.3px] rounded-[33554400px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function StatusBadge9() {
  return (
    <div className="absolute bg-[#fef2f2] h-[24.5px] left-[122.78px] rounded-[33554400px] top-[19.5px] w-[55.297px]" data-name="StatusBadge">
      <Text10 />
      <p className="-translate-x-full absolute font-['Heebo:Medium',sans-serif] leading-[16.5px] left-[34px] not-italic text-[#e7000b] text-[11px] text-right top-[2px] whitespace-nowrap" dir="auto">
        נדחה
      </p>
    </div>
  );
}

function TableCell30() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[198.078px]" data-name="Table Cell">
      <StatusBadge9 />
    </div>
  );
}

function Container78() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[2px] relative size-full">
        <p className="font-['Heebo:SemiBold',sans-serif] font-semibold leading-[13.5px] relative shrink-0 text-[#86868b] text-[9px] text-right whitespace-nowrap" dir="auto">
          ה
        </p>
      </div>
    </div>
  );
}

function Container79() {
  return (
    <div className="bg-[#f5f5f7] relative rounded-[33554400px] shrink-0 size-[24px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[2px] relative size-full">
        <p className="font-['Heebo:SemiBold',sans-serif] font-semibold leading-[13.5px] relative shrink-0 text-[#86868b] text-[9px] text-right whitespace-nowrap" dir="auto">
          פ
        </p>
      </div>
    </div>
  );
}

function Container77() {
  return (
    <div className="absolute content-stretch flex h-[24px] items-start left-[20px] pl-[51.328px] top-[19.75px] w-[93.328px]" data-name="Container">
      <Container78 />
      <Container79 />
    </div>
  );
}

function TableCell31() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[133.328px]" data-name="Table Cell">
      <Container77 />
    </div>
  );
}

function Container80() {
  return (
    <div className="absolute content-stretch flex h-[19.5px] items-start left-[20px] top-[22px] w-[101.766px]" data-name="Container">
      <p className="flex-[1_0_0] font-['Heebo:SemiBold',sans-serif] font-semibold leading-[19.5px] min-h-px min-w-px relative text-[#2c2c2c] text-[13px] text-right">₪90,000</p>
    </div>
  );
}

function TableCell32() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[141.766px]" data-name="Table Cell">
      <Container80 />
    </div>
  );
}

function TableCell33() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[211.266px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Heebo:Medium',sans-serif] leading-[19.5px] left-[191.81px] not-italic text-[#2c2c2c] text-[13px] text-right top-[22px] whitespace-nowrap" dir="auto">
        סקודה אוקטביה 2022
      </p>
    </div>
  );
}

function Container83() {
  return (
    <div className="content-stretch flex h-[19.5px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="font-['Heebo:Medium',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[#2c2c2c] text-[13px] text-right whitespace-nowrap" dir="auto">
        יוסי בניון
      </p>
    </div>
  );
}

function Container84() {
  return (
    <div className="content-stretch flex h-[15px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="font-['Heebo:Regular',sans-serif] leading-[15px] not-italic relative shrink-0 text-[#86868b] text-[10px] text-right whitespace-nowrap">056789012</p>
    </div>
  );
}

function Container82() {
  return (
    <div className="h-[34.5px] relative shrink-0 w-[50.594px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container83 />
        <Container84 />
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgContainer} />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[9px] relative size-full">
        <p className="font-['Heebo:SemiBold',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[#6e6e73] text-[12px] text-right whitespace-nowrap" dir="auto">
          י
        </p>
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="absolute content-stretch flex gap-[10px] h-[34.5px] items-center left-[20px] pl-[83.234px] top-[14.5px] w-[175.828px]" data-name="Container">
      <Container82 />
      <Container85 />
    </div>
  );
}

function TableCell34() {
  return (
    <div className="h-[63.5px] relative shrink-0 w-[215.828px]" data-name="Table Cell">
      <Container81 />
    </div>
  );
}

function TableCell35() {
  return <div className="absolute h-[63.5px] left-0 top-0 w-[68px]" data-name="Table Cell" />;
}

function TableRow5() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Table Row">
      <div aria-hidden="true" className="absolute border-[#f5f5f7] border-b border-solid inset-0 pointer-events-none" />
      <TableCell29 />
      <TableCell30 />
      <TableCell31 />
      <TableCell32 />
      <TableCell33 />
      <TableCell34 />
      <TableCell35 />
    </div>
  );
}

function TableCell36() {
  return (
    <div className="h-[63px] relative shrink-0 w-[133.734px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Heebo:Regular',sans-serif] leading-[18px] left-[114.44px] not-italic text-[#86868b] text-[12px] text-right top-[22.75px] whitespace-nowrap">09.02.2026</p>
    </div>
  );
}

function Text11() {
  return <div className="absolute bg-[#02a95c] left-[92.56px] rounded-[33554400px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function StatusBadge10() {
  return (
    <div className="absolute bg-[#e6f7ef] h-[24.5px] left-[69.52px] rounded-[33554400px] top-[19.5px] w-[108.563px]" data-name="StatusBadge">
      <Text11 />
      <p className="-translate-x-full absolute font-['Heebo:Medium',sans-serif] leading-[16.5px] left-[87px] not-italic text-[#02a95c] text-[11px] text-right top-[2px] whitespace-nowrap" dir="auto">
        בבדיקה ראשונית
      </p>
    </div>
  );
}

function TableCell37() {
  return (
    <div className="h-[63px] relative shrink-0 w-[198.078px]" data-name="Table Cell">
      <StatusBadge10 />
    </div>
  );
}

function Container87() {
  return (
    <div className="absolute bg-[#f5f5f7] content-stretch flex items-center justify-center left-[75.33px] p-[2px] rounded-[33554400px] size-[24px] top-0" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[33554400px]" />
      <p className="font-['Heebo:SemiBold',sans-serif] font-semibold leading-[13.5px] relative shrink-0 text-[#86868b] text-[9px] text-right whitespace-nowrap" dir="auto">
        מ
      </p>
    </div>
  );
}

function Container88() {
  return (
    <div className="absolute bg-[#f5f5f7] content-stretch flex items-center justify-center left-[57.33px] p-[2px] rounded-[33554400px] size-[24px] top-0" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[33554400px]" />
      <p className="font-['Heebo:SemiBold',sans-serif] font-semibold leading-[13.5px] relative shrink-0 text-[#86868b] text-[9px] text-right whitespace-nowrap" dir="auto">
        כ
      </p>
    </div>
  );
}

function Container89() {
  return (
    <div className="absolute bg-[#f5f5f7] content-stretch flex items-center justify-center left-[33.33px] p-[2px] rounded-[33554400px] size-[24px] top-0" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[33554400px]" />
      <p className="font-['Heebo:SemiBold',sans-serif] font-semibold leading-[13.5px] relative shrink-0 text-[#86868b] text-[9px] text-right whitespace-nowrap" dir="auto">
        ה
      </p>
    </div>
  );
}

function Container86() {
  return (
    <div className="absolute h-[24px] left-[20px] top-[19.75px] w-[93.328px]" data-name="Container">
      <Container87 />
      <Container88 />
      <Container89 />
    </div>
  );
}

function TableCell38() {
  return (
    <div className="h-[63px] relative shrink-0 w-[133.328px]" data-name="Table Cell">
      <Container86 />
    </div>
  );
}

function Container90() {
  return (
    <div className="absolute content-stretch flex h-[19.5px] items-start left-[20px] top-[22px] w-[101.766px]" data-name="Container">
      <p className="flex-[1_0_0] font-['Heebo:SemiBold',sans-serif] font-semibold leading-[19.5px] min-h-px min-w-px relative text-[#2c2c2c] text-[13px] text-right">₪150,000</p>
    </div>
  );
}

function TableCell39() {
  return (
    <div className="h-[63px] relative shrink-0 w-[141.766px]" data-name="Table Cell">
      <Container90 />
    </div>
  );
}

function TableCell40() {
  return (
    <div className="h-[63px] relative shrink-0 w-[211.266px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Heebo:Medium',sans-serif] leading-[19.5px] left-[191.36px] not-italic text-[#2c2c2c] text-[13px] text-right top-[22px] whitespace-nowrap" dir="auto">
        ניסאן קשקאי 2025
      </p>
    </div>
  );
}

function Container93() {
  return (
    <div className="content-stretch flex h-[19.5px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="font-['Heebo:Medium',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[#2c2c2c] text-[13px] text-right whitespace-nowrap" dir="auto">
        מיכל ברק
      </p>
    </div>
  );
}

function Container94() {
  return (
    <div className="content-stretch flex h-[15px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="font-['Heebo:Regular',sans-serif] leading-[15px] not-italic relative shrink-0 text-[#86868b] text-[10px] text-right whitespace-nowrap">067890123</p>
    </div>
  );
}

function Container92() {
  return (
    <div className="h-[34.5px] relative shrink-0 w-[51px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container93 />
        <Container94 />
      </div>
    </div>
  );
}

function Container95() {
  return (
    <div className="relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[33554400px] size-full" src={imgContainer} />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[9px] relative size-full">
        <p className="font-['Heebo:SemiBold',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[#6e6e73] text-[12px] text-right whitespace-nowrap" dir="auto">
          מ
        </p>
      </div>
    </div>
  );
}

function Container91() {
  return (
    <div className="absolute content-stretch flex gap-[10px] h-[34.5px] items-center left-[20px] pl-[82.828px] top-[14.5px] w-[175.828px]" data-name="Container">
      <Container92 />
      <Container95 />
    </div>
  );
}

function TableCell41() {
  return (
    <div className="h-[63px] relative shrink-0 w-[215.828px]" data-name="Table Cell">
      <Container91 />
    </div>
  );
}

function TableCell42() {
  return <div className="absolute h-[63px] left-0 top-0 w-[68px]" data-name="Table Cell" />;
}

function TableRow6() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Table Row">
      <TableCell36 />
      <TableCell37 />
      <TableCell38 />
      <TableCell39 />
      <TableCell40 />
      <TableCell41 />
      <TableCell42 />
    </div>
  );
}

function TableBody() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Table Body">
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
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Table">
      <TableHeader />
      <TableBody />
    </div>
  );
}

function Container35() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[16px] w-full" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-px relative size-full">
          <Container36 />
          <Container37 />
          <Table />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e5ea] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.04)]" />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] h-full items-start min-h-px min-w-px relative">
      <Pn />
      <Frame3 />
      <Container35 />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start justify-center min-h-px min-w-px relative w-full" data-name="Container">
      <Frame />
    </div>
  );
}

function DashboardPage() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-h-px min-w-px relative" data-name="DashboardPage">
      <Container1 />
    </div>
  );
}

function Container() {
  return (
    <div className="flex-[2103_0_0] h-full min-h-px min-w-px relative" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[12px] relative size-full">
          <DashboardPage />
        </div>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="h-[13.553px] relative shrink-0 w-[48.881px]" data-name="ברוש">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48.8806 13.5533">
        <g id="××¨××©">
          <path d={svgPaths.p3aa7c580} fill="var(--fill-0, #1D1D1F)" id="Vector" />
          <path d={svgPaths.p38239e00} fill="var(--fill-0, #1D1D1F)" id="Vector_2" />
          <path d={svgPaths.pabde980} fill="var(--fill-0, #1D1D1F)" id="Vector_3" />
          <path d={svgPaths.pab93100} fill="var(--fill-0, #1D1D1F)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Icon3() {
  return (
    <div className="h-[29px] relative shrink-0 w-[18px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 29">
        <g clipPath="url(#clip0_496_3038)" id="Icon">
          <path d={svgPaths.p30f93b00} fill="var(--fill-0, black)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_496_3038">
            <rect fill="white" height="29" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function BroshLogoPill() {
  return (
    <div className="content-stretch flex h-[37px] items-center justify-center px-[9.906px] relative rounded-[4px] shrink-0 w-[36px]" data-name="BroshLogoPill">
      <Icon3 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="relative shrink-0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative">
        <Component />
        <BroshLogoPill />
      </div>
    </div>
  );
}

function Container96() {
  return (
    <div className="h-[64px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end px-[16px] relative size-full">
          <Frame1 />
        </div>
      </div>
    </div>
  );
}

function Text12() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[51.203px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-end relative size-full">
        <p className="font-['Heebo:Medium',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[#002817] text-[13px] text-right whitespace-nowrap" dir="auto">
          דף הבית
        </p>
      </div>
    </div>
  );
}

function SidebarSvgIcon() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="SidebarSvgIcon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="SidebarSvgIcon">
          <path d={svgPaths.p1fc96a00} id="Vector" stroke="var(--stroke-0, #1250FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p33089d00} id="Vector_2" stroke="var(--stroke-0, #1250FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p49cfa80} id="Vector_3" stroke="var(--stroke-0, #1250FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p1cfbf300} id="Vector_4" stroke="var(--stroke-0, #1250FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function SidebarItem() {
  return (
    <div className="bg-[#f1f3f4] h-[44px] relative rounded-[12px] shrink-0 w-full" data-name="SidebarItem">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex gap-[12px] items-center justify-end px-[12px] relative size-full">
          <Text12 />
          <SidebarSvgIcon />
        </div>
      </div>
    </div>
  );
}

function Text13() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[44.484px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Heebo:Medium',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[#002817] text-[13px] text-center whitespace-nowrap" dir="auto">
          מסמכים
        </p>
      </div>
    </div>
  );
}

function SidebarSvgIcon1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="SidebarSvgIcon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="SidebarSvgIcon">
          <path d={svgPaths.p3713e00} id="Vector" stroke="var(--stroke-0, #002817)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.pd2076c0} id="Vector_2" stroke="var(--stroke-0, #002817)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M8.33333 7.5H6.66667" id="Vector_3" stroke="var(--stroke-0, #002817)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M13.3333 10.8333H6.66667" id="Vector_4" stroke="var(--stroke-0, #002817)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M13.3333 14.1667H6.66667" id="Vector_5" stroke="var(--stroke-0, #002817)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function SidebarItem1() {
  return (
    <div className="h-[44px] relative rounded-[12px] shrink-0 w-full" data-name="SidebarItem">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex gap-[12px] items-center justify-end px-[12px] relative size-full">
          <Text13 />
          <SidebarSvgIcon1 />
        </div>
      </div>
    </div>
  );
}

function Text14() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[39.016px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Heebo:Medium',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[#002817] text-[13px] text-center whitespace-nowrap" dir="auto">
          לקוחות
        </p>
      </div>
    </div>
  );
}

function SidebarSvgIcon2() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="SidebarSvgIcon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="SidebarSvgIcon">
          <path d={svgPaths.p25397b80} id="Vector" stroke="var(--stroke-0, #002817)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2c4f400} id="Vector_2" stroke="var(--stroke-0, #002817)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2241fff0} id="Vector_3" stroke="var(--stroke-0, #002817)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.pae3c380} id="Vector_4" stroke="var(--stroke-0, #002817)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function SidebarItem2() {
  return (
    <div className="h-[44px] relative rounded-[12px] shrink-0 w-full" data-name="SidebarItem">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex gap-[12px] items-center justify-end px-[12px] relative size-full">
          <Text14 />
          <SidebarSvgIcon2 />
        </div>
      </div>
    </div>
  );
}

function Container97() {
  return (
    <div className="flex-[764_0_0] min-h-px min-w-px relative w-full" data-name="Container">
      <div className="flex flex-col items-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[4px] items-end pt-[24px] px-[12px] relative size-full">
          <SidebarItem />
          <SidebarItem1 />
          <SidebarItem2 />
        </div>
      </div>
    </div>
  );
}

function AppLayout() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[38.453px]" data-name="AppLayout">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Heebo:Medium',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[13px] text-black text-center whitespace-nowrap" dir="auto">
          הגדרות
        </p>
      </div>
    </div>
  );
}

function SidebarSvgIcon3() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="SidebarSvgIcon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="SidebarSvgIcon">
          <path d={svgPaths.ped54800} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3b27f100} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function SlotClone() {
  return (
    <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="SlotClone">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex gap-[12px] items-center justify-end pl-[113.547px] relative size-full">
          <AppLayout />
          <SidebarSvgIcon3 />
        </div>
      </div>
    </div>
  );
}

function Text15() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[31.625px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Heebo:Medium',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[13px] text-black text-center whitespace-nowrap" dir="auto">
          יציאה
        </p>
      </div>
    </div>
  );
}

function SidebarSvgIcon4() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="SidebarSvgIcon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="SidebarSvgIcon">
          <path d={svgPaths.p38966ca0} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p14ca9100} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M17.5 10H7.5" id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex gap-[12px] items-center justify-end pl-[120.375px] relative size-full">
          <Text15 />
          <SidebarSvgIcon4 />
        </div>
      </div>
    </div>
  );
}

function SidebarSvgIcon5() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SidebarSvgIcon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SidebarSvgIcon">
          <path d="M2.66667 8H13.3333" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M2.66667 4H13.3333" id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M2.66667 12H13.3333" id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button5() {
  return (
    <div className="h-[44px] relative rounded-[10px] shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex gap-[12px] items-center justify-end pl-[95.703px] relative size-full">
          <p className="font-['Heebo:Medium',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[13px] text-black text-center whitespace-nowrap" dir="auto">
            כווץ תפריט
          </p>
          <SidebarSvgIcon5 />
        </div>
      </div>
    </div>
  );
}

function Container98() {
  return (
    <div className="h-[165px] relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[4px] items-start pt-[13px] px-[24px] relative size-full">
        <SlotClone />
        <Button4 />
        <Button5 />
      </div>
    </div>
  );
}

export default function CarLoanManagementPrototype() {
  return (
    <div className="bg-white content-stretch flex gap-[24px] items-start pl-[24px] pr-[12px] py-[12px] relative size-full" data-name="Car Loan Management Prototype">
      <Container />
      <div className="h-[969px] relative rounded-[16px] shrink-0 w-[183px]" data-name="Sidebar">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-px relative size-full">
          <Container96 />
          <Container97 />
          <Container98 />
        </div>
      </div>
    </div>
  );
}