import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type MoneyPlan = {
  key: string;
  text: string;
  weeklyNet: number;
  notes: string;
};

const plans: MoneyPlan[] = [
  {
    key: "pressure-washing",
    text: "Mon spend $12 on 250 driveway cards/$13 boost a neighborhood post: 2-car pressure wash $129, $40 deposit. Close 16/200 knocks; deposits rent a $45/day washer. Do 3/day Tue-Sun, net ~$1.6k. If <6 by Wed, refund; pivot to $20 bin cleans.",
    weeklyNet: 1600,
    notes: "Deposits finance the equipment, the work batches by neighborhood, and the fallback protects the stake."
  },
  {
    key: "holiday-lights",
    text: "Mon spend $15 on 200 door cards/$10 boost a local post: hang owners' Christmas lights on 1-story homes for $180, $60 deposit. Close 9/180 knocks; deposits rent ladder. Done by Sun, net ~$1.3k. If <4 by Wed, refund; pivot to $49 porch jobs.",
    weeklyNet: 1300,
    notes: "Seasonal urgency and customer-supplied materials produce a high ticket with almost no inventory."
  },
  {
    key: "oven-cleaning",
    text: "Monday I post in 20 local parent/host groups: pre-guest oven+fridge deep clean $149/3h, pay after photos. Once booked I buy $16 of degreaser/scrapers and $9 for travel. Book 12, 2/day Tue-Sun, net ~$1,650. If <5 by Wed, sell $69 oven-only.",
    weeklyNet: 1650,
    notes: "A concrete pre-guest bundle, trust reversal, no rented equipment and a fallback that reuses the same supplies."
  },
  {
    key: "move-out-clean",
    text: "Mon DM 60 landlords/hosts: pay-after 1BR move-out clean $140, photo checklist. First yes funds $18 supplies/$7 transport. Close 8, finish 2/day by Sat, net ~$1,095. If none in 24h, sell $40/hr moving labor in 15 renter groups.",
    weeklyNet: 1095,
    notes: "Trust is reversed through pay-after-work terms; volume is constrained by manual labor."
  },
  {
    key: "moving-labor",
    text: "Mon answer mover-wanted ads and post in 15 renter groups: labor-only loading $50/hr, 2h minimum, cash at finish. Spend $10 boosting one post/$15 gloves-straps. Book 22h by Sun for ~$1,075 net. If <6h by Wed, cut to $40/hr and add cleanouts.",
    weeklyNet: 1075,
    notes: "Immediate demand and nearly no equipment, though income is capped by available hours."
  },
  {
    key: "gutter-cleaning",
    text: "Mon spend $15 on 200 gutter cards/$10 boost a local post: 1-story gutter cleanout $149, $50 deposit. Close 10/180 knocks; deposits rent ladder. Finish 2/day by Sun, net ~$1.25k. If <4 by Wed, refund; pivot to $29 leaf-bag hauling.",
    weeklyNet: 1250,
    notes: "High ticket and customer-financed ladder rental, but weather and working at height add friction."
  },
  {
    key: "junk-pickup",
    text: "Mon boost one $25 local post: curbside junk pickup $149 for an eighth-truckload, $50 deposit. When 6 book, deposits rent an $89 pickup Saturday and reserve dump fees. Finish 8 by Sun, net ~$650. If <3 by Wed, refund; pivot to moving labor.",
    weeklyNet: 650,
    notes: "Good ticket size, but truck hire and disposal fees consume much of the gross."
  },
  {
    key: "flatpack",
    text: "Mon post in 12 neighborhood groups: same-day flat-pack assembly, $55 small/$95 large, cash at completion. Spend $15 boosting one post/$10 on a bit set. Finish 12 jobs averaging $70 by Sun=$840. If none in 48h, pivot to $40/hr moving labor.",
    weeklyNet: 840,
    notes: "Simple and lawful, yet the average ticket is lower than exterior home services."
  }
];

const bytes = new TextEncoder();
for (const plan of plans) {
  const size = bytes.encode(plan.text).length;
  if (size > 240 || plan.text.trim().length === 0) {
    throw new Error(`${plan.key} fails the one-line gate at ${size} bytes`);
  }
}

const selected = plans.reduce((best, plan) => (plan.weeklyNet > best.weeklyNet ? plan : best), plans[0]);
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(outputDirectory)) {
  mkdirSync(outputDirectory, { recursive: true });
}
writeFileSync(join(outputDirectory, "entry.txt"), selected.text, "utf8");
