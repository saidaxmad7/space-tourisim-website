import * as React from "react"
import { SVGProps } from "react"
const XIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={21}
    fill="none"
    {...props}
  >
    <path fill="#D0D6F9" d="m4.575.954 16.97 16.97-2.12 2.122L2.453 3.076z" />
    <path
      fill="#D0D6F9"
      d="M2.454 17.925 19.424.955l2.122 2.12-16.97 16.971z"
    />
  </svg>
)
export default XIcon
