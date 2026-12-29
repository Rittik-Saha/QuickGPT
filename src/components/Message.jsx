import React, { useEffect } from "react";
import { assets } from "../assets/assets";
import moment from "moment";
import Markdown from "react-markdown";
import Prism from "prismjs";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-python";
import "prismjs/components/prism-bash";

const Message = ({ message }) => {
  useEffect(() => {
    if (message?.content && !message.isImage) {
      Prism.highlightAll();
    }
  }, [message?.content, message?.isImage]);

  if (!message) return null;

  return (
    <div>
      {message.role === "user" ? (
        <div className="flex items-start justify-end my-4 gap-2">
          <div className="flex flex-col gap-2 p-2 px-4 bg-slate-50 dark:bg-[#57317C]/30 border border-[#80609F]/30 rounded-md max-w-2xl">
            <p className="text-sm dark:text-primary wrap-break-word">{message.content}</p>
            <span className="text-xs text-gray-400 dark:text-[#B1A6C0]">
              {moment(message.timestamp).fromNow()}
            </span>
          </div>
          <img
            src={assets.user_icon}
            alt="User"
            className="w-8 rounded-full shrink-0"
          />
        </div>
      ) : (
        <div className="inline-flex flex-col gap-2 p-3 max-w-2xl bg-primary/20 dark:bg-[#57317C]/30 border border-[#80609F]/30 rounded-md my-4">
          {message.isImage ? (
            <div className="flex flex-col gap-2">
              <img
                src={message.content}
                alt="Generated"
                className="w-full max-w-md rounded-md"
              />
              <a
                href={message.content}
                download={`quickgpt-${message.timestamp || Date.now()}.jpg`}
                className="text-xs text-purple-700 dark:text-purple-300 hover:underline w-fit"
              >
                Download image
              </a>
            </div>
          ) : (
            <div className="text-sm dark:text-primary reset-tw overflow-x-auto">
              <Markdown>{message.content}</Markdown>
            </div>
          )}
          <span className="text-xs text-gray-400 dark:text-[#B1A6C0]">
            {moment(message.timestamp).fromNow()}
          </span>
        </div>
      )}
    </div>
  );
};

export default Message;