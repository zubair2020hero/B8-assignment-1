# কম্পাইলেশন (tsc)-এর সময় টাইপস্ক্রিপ্ট (TypeScript) কোডের ক্ষেত্রে পর্দার আড়ালে কী ঘটে এবং tsconfig.json কী ভূমিকা পালন করে?

## Introduction
TypeScript হলো JavaScript-এর একটি সুপারসেট। TypeScript কোড সরাসরি ব্রাউজারে চলে না তাই  এজন্য TypeScript Compiler বা tsc ব্যবহার করে কোডকে JavaScript-এ রূপান্তর করতে হয়। tsconfig.json এর মাধ্যেমে ফাইল কনফিগারেশন করে নিয়ন্ত্রণ করে। 

## Detailed Explanation with Code Examples

#### tsc মাধ্যেমে Compile করে Typescript কোডকে JavaScript কোড এ রুপান্তর করা কাজে ব্যবহার হয়।

- TypeScript
```
const multiplyValue = (value: number, multiplier: number = 2): number => {
  return value * multiplier;
};
```
- TypeScript থেকে JavaScript কোড এ রুপান্তর।

```
const multiplyValue = (value, multiplier = 2) => {
    return value * multiplier;
};
```
#### tsconfig.json হলো TypeScript প্রজেক্টের কনফিগারেশন ফাইল কে নিয়ন্ত্রণ করে। যেমন JavaScript Version তৈরী। আবার আমি src ফোল্ডার এ যে Typescript কোড করছি তা JavaScript কোড এর রুপান্তর করে dist ফোল্ডার এ রাখছে JavaScript ফাইল। 

```
{
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist",
    "module": "esnext",
    "target": "esnext",
    "types": [],
    "sourceMap": true,
    "declaration": true,
    "declarationMap": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "strict": true,
    "jsx": "react-jsx",
    "verbatimModuleSyntax": true,
    "isolatedModules": true,
    "noUncheckedSideEffectImports": true,
    "moduleDetection": "force",
    "skipLibCheck": true,
  }
}
```
## Conclusion
TypeScript Compilation শুধু কোডকে JavaScript-এ রূপান্তর করে না, বরং Type Checking-এর মাধ্যমে কোডের নির্ভরযোগ্যতাও বাড়ায়। অন্যদিকে, tsconfig.json পুরো Compilation প্রক্রিয়াকে নিয়ন্ত্রণ ও কিভাবে নিজের মত কাজ করবো তা সহজ করে দেয়। Project যাতে সুন্দর ভাবে করতে পারি তার জন্য সাহায্যে ও করে থাকে। tsconfig.json সম্পর্কে পরিষ্কার ধারণা থাকা অত্যন্ত গুরুত্বপূর্ণ।