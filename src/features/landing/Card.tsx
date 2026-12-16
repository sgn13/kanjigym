export const Card = (props: {
  icon?: React.ReactNode;
  title: string;
  description: string;
  className?: string;
  children?: React.ReactNode;
}) => (
  <div className="rounded-xl bg-slate-100 px-4 py-8 ">
    <div className="text-2xl font-medium ">
      {props.title}
    </div>

    <div className="mt-2">
      {props.description}
    </div>
    {props.children}
    {/* <div className="mt-6">{props.buttons}</div> */}
  </div>
);
