export const FeatureCard = (props: {
  icon?: React.ReactNode;
  title: string;
  className?: string;
  children?: React.ReactNode;
}) => (
  <div className={`cursor-pointer rounded-xl border border-border bg-card p-4 ${props.className}`}>
    <div className="text-center text-[24px] font-bold text-[#363636]">
      {props.icon}
    </div>

    {/* <div className="py-4">
      {props.title}
    </div> */}

    {/* <div className="my-3 w-8 border-t border-purple-400" /> */}

    {props.children && <div className="mt-4 ">{props.children}</div>}
  </div>
);
