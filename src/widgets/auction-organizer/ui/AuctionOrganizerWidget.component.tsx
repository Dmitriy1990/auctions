import { Card, CardContent, CardHeader } from '@/shared/ui';
import { Building2, Phone, User } from 'lucide-react';
import type { AuctionShowResponse } from '@/shared/api/model';

interface Props {
  auction: AuctionShowResponse;
}

export function AuctionOrganizerWidgetComponent({ auction }: Props) {
  const organizer = auction.organizer;
  const contacts = auction.contacts ?? [];
  const contactsHidden = contacts.length === 0;

  return (
    <Card>
      <CardHeader>
        <h3 className="flex items-center gap-2 text-lg font-semibold">
          <Building2 className="h-5 w-5" />
          Организатор
        </h3>
      </CardHeader>

      <CardContent className="space-y-4">
        <ul className="space-y-2">
          <li className="flex justify-between gap-4">
            <span className="text-xs text-muted-foreground">Организация</span>
            <div className="text-right">
              {!organizer?.organization_name ? (
                <p className="text-sm italic text-muted-foreground">Информация скрыта</p>
              ) : (
                <>
                  <p className="font-medium">{organizer.organization_name}</p>
                  <p className="text-sm text-muted-foreground">
                    ИНН: {organizer.organization_inn ?? '—'}
                    {organizer.organization_kpp ? ` / КПП: ${organizer.organization_kpp}` : ''}
                  </p>
                </>
              )}
            </div>
          </li>

          <li className="flex justify-between gap-4">
            <span className="text-xs text-muted-foreground">Контактные лица</span>

            <div className="text-right">
              {contactsHidden ? (
                <p className="text-sm italic text-muted-foreground">Контакты скрыты</p>
              ) : (
                <ul className="space-y-2">
                  {contacts.map((c, i) => (
                    <li key={i}>
                      <p className="flex justify-end items-center gap-2 font-medium">
                        <User className="h-4 w-4 text-muted-foreground" />
                        {c.name ?? '—'}
                      </p>

                      <div className="mt-1 flex flex-col items-end gap-1 text-sm text-muted-foreground">
                        {c.phone && (
                          <a
                            href={`tel:${c.phone}`}
                            className="inline-flex items-center gap-1 hover:text-foreground">
                            <Phone className="h-3.5 w-3.5" />
                            {c.phone}
                          </a>
                        )}

                        {c.work_phone && (
                          <a
                            href={`tel:${c.work_phone}`}
                            className="inline-flex items-center gap-1 hover:text-foreground">
                            <Phone className="h-3.5 w-3.5" />
                            {c.work_phone} (раб.)
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        </ul>
      </CardContent>
    </Card>
  );
}
