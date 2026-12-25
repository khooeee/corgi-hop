export const worlds = [
  {
    title:'Backyard Adventure', areas:['The Lawn','Vegetable Patch','Garden Trellis','Hedge Maze','Treehouse'],
    floor:'grass', danger:'sprinkler', patrol:'mower', above:'squirrel', ride:'bridge', spring:'pot',
    routes:[
      'lawn easy stairs lawn hills jump lawn bench',
      'jump spray spring hills spray launch stairs flight',
      'climb swing stairs rain rise climb rain swing climb',
      'roof fast patrol dive swing roof chase fast sprint'
    ]
  },
  {
    title:'Neighborhood Park', areas:['Duck Pond','Playground','Oak Canopy','Picnic Hill','Park Gate'],
    floor:'grass', danger:'fountain', patrol:'skate', above:'squirrel', ride:'swing', spring:'mushroom',
    routes:[
      'easy pond bench jump swing pond hills flight',
      'spring swing spray stairs swing flight rise launch',
      'climb rain rise swing rain roof trees climb swing',
      'patrol fast pond chase roof swing sprint rain dive'
    ]
  },
  {
    title:'Snowy Streets', areas:['First Snow','Frozen Canal','Icicle Pass','Snowball Run','Ski Lodge'],
    floor:'ice', danger:'geyser', patrol:'snowball', above:'snow', ride:'floe', spring:'snowcap',
    routes:[
      'lawn hills stairs bench jump flight rise pond',
      'swing pond flight spray pond fast sprint dive',
      'rise rain climb swing rain hills climb trees launch',
      'patrol chase fast sprint patrol dive chase roof fast'
    ]
  },
  {
    title:'Dog Cafe', areas:['Window Seats','Tea Time','The Counter','Closing Time','Cafe Patio'],
    floor:'table', danger:'steam', patrol:'teapot', above:'drop', ride:'tray', spring:'macaron',
    routes:[
      'bench stairs swing easy pond rise launch swing',
      'spray spring hills spray swing chase flight spray',
      'climb roof rain rise trees rain swing climb launch',
      'patrol pond chase fast spray trees swing roof sprint'
    ]
  },
  {
    title:'Biscuit Bakery', areas:['Dough Room','The Ovens','Cooling Racks','Packing Line','Biscuit Box'],
    floor:'belt', danger:'flame', patrol:'dough', above:'flour', ride:'tray', spring:'bread',
    routes:[
      'easy bench fast stairs patrol flight launch patrol',
      'spray chase sprint fast spray roof swing dive',
      'climb rise rain trees swing climb roof pond launch',
      'sprint patrol fast chase rain swing spray chase sprint'
    ]
  },
  {
    title:'Cozy Living Room', areas:['The Sofa','Pillow Fort','Bookshelf','Rug Rush','Home Sweet Home'],
    floor:'pillow', danger:'yarn', patrol:'vacuum', above:'book', ride:'shelf', spring:'cushion',
    routes:[
      'lawn stairs bench hills spring flight pond rise',
      'roof climb swing rise patrol trees swing launch',
      'climb rain trees roof climb swing rise rain dive',
      'patrol sprint chase spray fast patrol chase dive sprint'
    ]
  }
] as const

export type World = typeof worlds[number]
