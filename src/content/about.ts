import {binCopy, serviceChoice, frequencies} from '../config/services';
import {business} from '../config/business';
import {features} from '../config/features';

export const about = {
 founders:'',
 cover:{
 title:['We give a','crap.'],
 deck:'About dogs. About gardens. About having one less thing on your mind.',
 intro:'Scoop is a professional dog poo collection service for gardens. Choose '+serviceChoice+'.',
 edition:'The garden issue',
 headline:['Good boy','Does it again'],
 },
 story:'It always starts with a good dog.',
 frames:[
 {title:'The good bit',text:'A welcome fit for royalty. Even if you only went out for milk.',art:'run'},
 {title:'The inevitable bit',text:'One quick squat. Not a care in the world.',art:'squat'},
 {title:'The human bit',text:'You pop out to hang the washing. Suddenly it’s a very high-stakes game of hopscotch.',art:'step'},
 {title:'Enter Scoop',text:'We pick up the poo in the agreed garden areas. '+binCopy, art:'collect'},
 {title:'Back to the good bit',text:'You can look up again. Someone’s waiting for you to throw that ball.',art:'garden'},
 ] as const,
 scenes:[
 {label:'Before Scoop',description:'Eyes down. A dog looks on as their owner tiptoes between piles of poo.'},
 {label:'After Scoop',description:'Feet up. The owner relaxes with a cuppa while the dog plays on the same lawn, now clear of poo.'}
 ],
 philosophy:['Dogs are brilliant.','Their admin isn’t.'],
 joys:['Muddy walks','Sofa cuddles','Games of fetch','A best mate'],
 thoughts:[
 'Some days, the hardest part is finding ten spare minutes. Other days, it’s bending down to reach the grass. And sometimes you’d just like to step outside in your slippers without checking the lawn first.',
 'Getting a hand with that one job doesn’t make you any less of a dog person.',
 ],
 manifesto:'A few things we give a scoop about.',
 values:[
 ['Your time is yours.', 'A Sunday morning is a lovely thing to get back.'],
 ['Good dogs deserve good gardens.', 'Room for the zoomies. And for everyone else.'],
 ['No excuses needed.', 'You never have to explain why you’d like a hand.'],
 ['Keep it simple.', 'Agree the work and the price before the clean.'],
 ['Be a good neighbour.', 'Treat each gate, path and patch of grass with care.']
 ],
 mascot:'Biscuit',
 role:'Chief Poo Officer',
 bio:'Our fictional mascot. Head of garden inspections and the reason someone invented the pooper scooper.',
 profile:[
 ['Department','Quality sniffing'],
 ['Qualifications','Very good boy'],
 ['Special skill','Creating more work'],
 ['Favourite equipment','Tennis ball'],
 ['Productivity','Questionable'],
 ['Employee of the month','Self-appointed'],
 ],
 actions:[
 {id:'treat',label:'Give a treat',icon:'bone',reply:'Excellent. He’d like to discuss a second bonus.'},
 {id:'fetch',label:'Throw the ball',icon:'ball',reply:'Meeting cancelled. Priorities have changed.'},
 {id:'scratch',label:'Give a scratch',icon:'paw',reply:'Employee satisfaction is at an all-time high.'},
 {id:'delegate',label:'Ask him to clean up',icon:'scoop',reply:'Biscuit has delegated this one to Scoop.'}
 ] as const,
 local:'We plan our rounds around the households we can reach. '+(business.areaSummary.trim() || 'Tell us your postcode so we can check whether your garden is on our patch.'),
 areaLink:features.coverage?'Check my area':'Explore service areas',
 facts:[
 ['What we collect','Dog poo from agreed garden areas.'],
 ['How often',frequencies.map(f=>f.name).join(' / ')],
 ['Where it goes','Securely bagged, in your own designated bin on your property.'],
 ['Favourite smell','Freshly cut grass.'],
 ['Least favourite','Take a guess.']
 ],
 signOff:'You enjoy the dog. We’ll handle the other end of the arrangement.',
};
