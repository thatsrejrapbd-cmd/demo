import { Subject } from './types';

export const COMMERCE_SYLLABUS: Subject[] = [
  {
    id: 'acc1',
    name: 'হিসাববিজ্ঞান ১ম',
    icon: '🧮',
    chapters: [
      {
        id: 'acc1_ch1',
        title: 'হিসাববিজ্ঞানের পরিচিতি',
        topics: [
          { id: 'acc1_ch1_t1', title: 'লেনদেন সনাক্তকরণ', completed: false },
          { id: 'acc1_ch1_t2', title: 'হিসাব সমীকরণ', completed: false },
        ]
      },
      {
        id: 'acc1_ch2',
        title: 'হিসাবের বইসমূহ',
        topics: [
          { id: 'acc1_ch2_t1', title: 'জাবেদা', completed: false },
          { id: 'acc1_ch2_t2', title: 'খতিয়ান', completed: false },
          { id: 'acc1_ch2_t3', title: 'নগদান বই', completed: false },
        ]
      },
      {
        id: 'acc1_ch3',
        title: 'ব্যাংক সমন্বয় বিবরণী',
        topics: [
          { id: 'acc1_ch3_t1', title: 'গরমিলের কারণ', completed: false },
          { id: 'acc1_ch3_t2', title: 'একক জের পদ্ধতি', completed: false },
        ]
      },
       {
        id: 'acc1_ch4',
        title: 'রেওয়ামিল',
        topics: [
          { id: 'acc1_ch4_t1', title: 'রেওয়ামিল প্রস্তুতকরণ', completed: false },
          { id: 'acc1_ch4_t2', title: 'অশুদ্ধি সংশোধন', completed: false },
        ]
      }
    ]
  },
  {
    id: 'fin1',
    name: 'ফিন্যান্স ও ব্যাংকিং ১ম',
    icon: '💰',
    chapters: [
      {
        id: 'fin1_ch1',
        title: 'অর্থায়নের সূচনা',
        topics: [
          { id: 'fin1_ch1_t1', title: 'অর্থায়নের নীতিসমূহ', completed: false },
          { id: 'fin1_ch1_t2', title: 'সামাজিক দায়বদ্ধতা', completed: false },
        ]
      },
      {
        id: 'fin1_ch3',
        title: 'অর্থের সময়মূল্য',
        topics: [
          { id: 'fin1_ch3_t1', title: 'FV & PV নির্ণয়', completed: false },
          { id: 'fin1_ch3_t2', title: 'অ্যানুইটি', completed: false },
          { id: 'fin1_ch3_t3', title: 'লোন অ্যামোর্টাইজেশন', completed: false },
        ]
      }
    ]
  },
  {
    id: 'mgt1',
    name: 'ব্যবসায় সংগঠন ১ম',
    icon: '🏢',
    chapters: [
      {
        id: 'mgt1_ch1',
        title: 'ব্যবসায়ের মৌলিক ধারণা',
        topics: [
          { id: 'mgt1_ch1_t1', title: 'শিল্প ও বাণিজ্য', completed: false },
          { id: 'mgt1_ch1_t2', title: 'প্রত্যক্ষ সেবা', completed: false },
        ]
      },
      {
        id: 'mgt1_ch2',
        title: 'একমালিকানা ব্যবসায়',
        topics: [
          { id: 'mgt1_ch2_t1', title: 'বৈশিষ্ট্য ও গুরুত্ব', completed: false },
        ]
      },
      {
        id: 'mgt1_ch3',
        title: 'অংশীদারি ব্যবসায়',
        topics: [
          { id: 'mgt1_ch3_t1', title: 'চুক্তিপত্র', completed: false },
          { id: 'mgt1_ch3_t2', title: 'নিবন্ধন', completed: false },
        ]
      }
    ]
  },
    {
    id: 'mkt1',
    name: 'মার্কেটিং ১ম',
    icon: '📈',
    chapters: [
      {
        id: 'mkt1_ch1',
        title: 'বিপণন পরিচিতি',
        topics: [
          { id: 'mkt1_ch1_t1', title: 'বিপণনের মৌলিক ধারণা', completed: false },
          { id: 'mkt1_ch1_t2', title: '4P Marketing Mix', completed: false },
        ]
      }
    ]
  }
];
