import * as React from "react"
import { cn } from "../lib/utils"
import { Eye } from "./eye"

type HeadlineProps = {
  as?: "h1" | "h2" | "h3" | "p"
  text: string
  iris?: string
  asleep?: boolean
  className?: string
  id?: string
}

function Pair(props: React.ComponentProps<typeof Eye>) {
  return (
    <>
      <Eye className="eye-inline" {...props} />
      <Eye className="eye-inline" {...props} />
    </>
  )
}

function Word({ word, order, ...eye }: { word: string; order: number } & Pick<HeadlineProps, "iris" | "asleep">) {
  const pieces = word.split("oo")
  if (pieces.length === 1) return word
  return (
    <span className="whitespace-nowrap">
      {pieces.map((piece, index) => (
        <React.Fragment key={index}>
          {index > 0 && <Pair delay={1.3 + (order + index) * 1.7} {...eye} />}
          {piece}
        </React.Fragment>
      ))}
    </span>
  )
}

export function Headline({ as: Tag = "h2", text, iris, asleep, className, id }: HeadlineProps) {
  return (
    <Tag id={id} className={cn("display -ms-[0.03em]", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, index) => (
          <span key={index}>
            {index > 0 && " "}
            <Word word={word} order={index} iris={iris} asleep={asleep} />
          </span>
        ))}
      </span>
    </Tag>
  )
}
