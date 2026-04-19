export const samplePayload = {
  success: true,
  status: 200,
  data: {
    count: 12,
    data: [
      {
        keyword: 'speak dog',
        rank: 1,
        num: 218,
        hot: 5,
        change: '-',
        tag: [1],
        diff: 44,
        score: 83,
        exists: false,
        path: '/education/pet-language',
      },
      {
        keyword: 'dog translator app',
        rank: '2',
        diff: '19',
        pathName: '/education/pet-language',
      },
      {
        keyword: 'talk to puppy',
        rank: 5,
        diff: -3,
        group: '/games/pet-care',
      },
      {
        keyword: 'dog sound board',
        rank: 8,
        category: '/tools/soundboard',
      },
      {
        keyword: 'animal voice translator',
        rank: 10,
        diff: 0,
        cluster: '/tools/soundboard',
      },
      {
        keyword: 'dog whistle training',
        rank: 12,
        diff: 7,
        path: '/training',
      },
      {
        keyword: 'puppy training words',
        rank: 3,
        diff: null,
      },
    ],
  },
};

export const samplePayloadText = JSON.stringify(samplePayload, null, 2);
