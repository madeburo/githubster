import Image from "next/image";

export function Wordmark() {
  return (
    <span className="brand" dir="ltr">
      <Image src="/orbit/mark.svg" alt="" width={32} height={32} unoptimized />
      Githubster
    </span>
  );
}
