import { TestBed } from '@angular/core/testing';

import { NoticiasRestService } from './noticias-rest.service';

describe('NoticiasRestService', () => {
  let service: NoticiasRestService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NoticiasRestService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
