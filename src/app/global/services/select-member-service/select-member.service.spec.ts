import { TestBed } from '@angular/core/testing';

import { SelectMemberService } from './select-member.service';

describe('SelectMemberService', () => {
  let service: SelectMemberService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SelectMemberService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
