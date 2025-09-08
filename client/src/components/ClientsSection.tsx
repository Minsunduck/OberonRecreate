const clients = [
  { id: 1, name: "Client 1" },
  { id: 2, name: "Client 2" },
  { id: 3, name: "Client 3" },
  { id: 4, name: "Client 4" },
  { id: 5, name: "Client 5" }
];

export default function ClientsSection() {
  return (
    <section id="clients" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-heading font-bold text-foreground mb-4" data-testid="text-clients-title">
            Trusted by Amazing Clients
          </h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center opacity-60">
          {clients.map((client) => (
            <div 
              key={client.id}
              className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
              data-testid={`client-card-${client.id}`}
            >
              <div className="h-12 bg-gray-300 rounded flex items-center justify-center">
                <span className="text-xs font-medium text-gray-500" data-testid={`text-client-${client.id}`}>
                  {client.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
