import React from "react";
import ArrowIcon from "../../../Icons/ArrowIcon";
import { getTasksTextWithHighlightedKeyword } from "./taskAndType";

export default function VayuxiERP() {
  const tasks = [
    {
      text: "Lead development of a mobile app for on-site workers and contractors, connected to ERP workflows.",
      keywords: ["mobile app", "on-site workers", "contractors", "ERP workflows"],
    },
    {
      text: "Built tools to calculate the area and length of complex machinery for lubrication using heating fabrics.",
      keywords: ["calculate", "complex machinery", "lubrication", "heating fabrics"],
    },
    {
      text: "Built contractor tools for daily site data, attendance, activities and resources.",
      keywords: ["daily site data", "attendance", "activities", "resources"],
    },
  ];
  const tags = ["React Native", "MongoDB", "OpenAI API"];

  return (
    <>
      <div className="flex flex-col space-y-5 max-w-xl px-4 md:px-0">
        <div className="flex flex-col spacey-y-2">
          {/* Title */}
          <span className="text-gray-100 sm:text-lg text-sm font-Arimo tracking-wide">
            Senior Application Developer <span className="text-AAsecondary">@ Vayuxi ERP</span>
          </span>
          {/* Date */}
          <span className="font-mono text-xs text-gray-500">Jun 2025 - Present · Surat, Gujarat, India · Remote</span>
        </div>
        <div className="flex flex-col space-y-4 sm:text-sm text-xs">
          {tasks.map((item, index) => {
            return (
              <div key={index} className="flex flex-row space-x-2">
                <ArrowIcon className={" h-5 w-4 text-AAsecondary flex-none"} />
                <span
                  className="text-gray-500 sm:text-sm text-xs"
                  dangerouslySetInnerHTML={{
                    __html: getTasksTextWithHighlightedKeyword(item.text, item.keywords),
                  }}
                ></span>
              </div>
            );
          })}
        </div>
        <div className="flex flex-wrap font-mono text-xs text-AAsecondary space-x-4">
          {tags.map(tag => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </>
  );
}
