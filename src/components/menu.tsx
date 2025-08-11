"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function DropdownMenuRadioGroupDemo() {
  const [position, setPosition] = React.useState("bottom")

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Nationality</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        {/* <DropdownMenuLabel>Panel Position</DropdownMenuLabel> */}
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="egyptian">Egyptian</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="french">French</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="american">American</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="british">British</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="canadian">Canadian</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="german">German</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
