import svgPaths from "./svg-mhe41m2n7p";

function Component() {
  return (
    <div className="h-[13.553px] relative shrink-0 w-[48.881px]" data-name="ברוש">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48.8806 13.5533">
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

function Icon() {
  return (
    <div className="h-[29px] relative shrink-0 w-[18px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 29">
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
      <Icon />
    </div>
  );
}

function Frame() {
  return (
    <div className="relative shrink-0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <Component />
        <BroshLogoPill />
      </div>
    </div>
  );
}

export default function Container() {
  return (
    <div className="content-stretch flex items-center justify-end px-[16px] relative size-full" data-name="Container">
      <Frame />
    </div>
  );
}