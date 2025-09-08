import { Gamepad2, Lightbulb, BarChart3, Smartphone } from "lucide-react";

const skills = [
  {
    id: 1,
    title: "Gaming Skills",
    description: "Lorem ipsum dolor sit amet libero adipiscing elit dolor sit amet.",
    icon: Gamepad2,
    color: "primary"
  },
  {
    id: 2,
    title: "Creative Ideas",
    description: "Lorem ipsum dolor sit amet libero adipiscing elit dolor sit amet.",
    icon: Lightbulb,
    color: "secondary"
  },
  {
    id: 3,
    title: "Design Direction",
    description: "Lorem ipsum dolor sit amet libero adipiscing elit dolor sit amet.",
    icon: BarChart3,
    color: "accent"
  },
  {
    id: 4,
    title: "Responsiveness",
    description: "Lorem ipsum dolor sit amet libero adipiscing elit dolor sit amet.",
    icon: Smartphone,
    color: "green-500"
  }
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 skills-container">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <div 
                key={skill.id}
                className="skill-card p-8 rounded-xl text-center"
                data-testid={`skill-card-${skill.id}`}
              >
                <div className={`w-16 h-16 bg-${skill.color}/20 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <Icon className={`w-8 h-8 text-${skill.color}`} />
                </div>
                <h4 className="font-heading font-semibold text-foreground mb-2" data-testid={`text-skill-title-${skill.id}`}>
                  {skill.title}
                </h4>
                <p className="text-sm text-muted-foreground" data-testid={`text-skill-desc-${skill.id}`}>
                  {skill.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
