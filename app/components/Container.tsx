import React from "react";
const Container = ({
  classes = "",
  children,
}: Readonly<{
  classes?: string;
  children: React.ReactNode;
}>) => {
  return (
    <div className={`container mx-auto px-5 md:px-8 lg:px-0 ${classes}`}>
      {children}
    </div>
  );
};

export default Container;
