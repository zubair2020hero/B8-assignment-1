# TypeScript-এ type alias এবং interface-এর মধ্যে মূল পার্থক্যগুলো কী কী? কখন একটির পরিবর্তে অন্যটি বেছে নেওয়া উচিত?

## Introduction

TypeScript-এ type alias এবং interface হলো দুটি গুরুত্বপূর্ণ বৈশিষ্ট্য, আবার নিজের পছন্দ অনুযায়ী type তৈরি করা দুটি গুরুত্বপূর্ণ পদ্ধতি। দেখতে কাছাকাছি হলেও এদের ব্যবহারের ক্ষেত্রে কিছু মৌলিক পার্থক্য রয়েছে। সঠিকটি নির্বাচন করলে কোড আরও পরিষ্কার এবং রক্ষণাবেক্ষণযোগ্য হয়।

## Detailed Explanation with Code Examples

Type Alias ব্যবহার করে নিজের পছন্দ অনুযায়ী একটি নাম দিয়ে টাইপ সংজ্ঞায়িত করা যায়; এগুলো unions, tuples, primitive types, array types, function types, and object type এর ক্ষেত্রে উপযোগী।

```
type Car = {
  year: number;
  brand: string;
  model: string;
};

const car: Car = {
  year: 2002,
  brand: "Toyota",
  model: "Corolla"
};

```
Interface হলো কোনো অবজেক্টের গঠন নির্ধারণ করার আরেকটি উপায়। 

```
interface Mobile {
  brand: string;
  price: number;
  color: string;
}

let myMobile: Mobile = {
  brand: "Samsung",
  price: 25000,
  color: "Black"
};
```
## মূল পার্থক্যগুলো
- একে অপরে সম্প্রসারণ করা যায়, কিন্তু শুধুমাত্র Interface ডিক্লারেশন মার্জিং সমর্থন করে।
- শুধুমাত্র Type Alias ইউনিয়ন এবং ইন্টারসেকশন টাইপ সমর্থন করে।
- অবজেক্টের জন্য Interface এবং বাকি সবকিছুর জন্য Type Alias ব্যবহার করুন।

## Conclusion

Type Alias এবং Interface দুটিই TypeScript-এর গুরুত্বপূর্ণ বৈশিষ্ট্য। Extensible Contract তৈরির জন্য interface ব্যবহার করা ভালো। অন্যদিকে Union, Tuple, Primitive বা জটিল Type Composition-এর জন্য type alias বেশি উপযোগী। তবে প্রয়োজন অনুযায়ী দুটির যেকোনোটি ব্যবহার করা যায়।
